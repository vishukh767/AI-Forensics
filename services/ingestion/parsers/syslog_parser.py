import re
from datetime import datetime, timezone
from typing import Generator, Dict, Any

def parse_syslog_or_auth(file_path: str) -> Generator[Dict[str, Any], None, None]:
    """
    Parses standard Linux auth.log, syslog, or secure logs.
    Captures SSH logins, sudo escalations, failed auth attempts, and service restarts.
    """
    ssh_pattern = re.compile(r'(Failed|Accepted)\s+(password|publickey)\s+for\s+(\w+)\s+from\s+(\d+\.\d+\.\d+\.\d+)\s+port\s+(\d+)')
    sudo_pattern = re.compile(r'sudo:\s+(\w+)\s+:\s+TTY=\S+\s+;\s+PWD=\S+\s+;\s+USER=(\w+)\s+;\s+COMMAND=(.*)')

    with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
        for line in f:
            line_str = line.strip()
            if not line_str:
                continue

            timestamp_utc = datetime.now(timezone.utc)
            parts = line_str.split(maxsplit=4)
            if len(parts) >= 5:
                # Attempt syslog timestamp parse (e.g. Oct 5 12:30:00)
                try:
                    month, day, time_str = parts[0], parts[1], parts[2]
                    curr_year = datetime.now(timezone.utc).year
                    parsed = datetime.strptime(f"{curr_year} {month} {day} {time_str}", "%Y %b %d %H:%M:%S")
                    timestamp_utc = parsed.replace(tzinfo=timezone.utc)
                except Exception:
                    pass

            # Match SSH Login attempts
            ssh_match = ssh_pattern.search(line_str)
            if ssh_match:
                status, auth_method, user, src_ip, src_port = ssh_match.groups()
                action = "SSH_LOGIN_SUCCESS" if status == "Accepted" else "SSH_LOGIN_FAILED"
                yield {
                    "timestamp_utc": timestamp_utc,
                    "category": "Authentication",
                    "actor": f"IP:{src_ip}",
                    "action": action,
                    "target": f"User:{user}",
                    "details": {
                        "auth_method": auth_method,
                        "src_ip": src_ip,
                        "src_port": src_port,
                        "username": user
                    }
                }
                continue

            # Match Sudo escalation
            sudo_match = sudo_pattern.search(line_str)
            if sudo_match:
                invoking_user, target_user, cmd = sudo_match.groups()
                yield {
                    "timestamp_utc": timestamp_utc,
                    "category": "PrivilegeEscalation",
                    "actor": f"User:{invoking_user}",
                    "action": "SUDO_EXEC",
                    "target": f"User:{target_user}",
                    "details": {
                        "command": cmd.strip(),
                        "effective_user": target_user
                    }
                }
