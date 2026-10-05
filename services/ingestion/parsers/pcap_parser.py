from datetime import datetime, timezone
from typing import Generator, Dict, Any
from scapy.all import PcapReader, IP, TCP, UDP, DNS, DNSQR

def parse_pcap_packets(file_path: str, max_packets: int = 5000) -> Generator[Dict[str, Any], None, None]:
    """
    Streams PCAP frames, parsing IP connections, DNS lookups, and potential C2 flows.
    """
    with PcapReader(file_path) as pcap_reader:
        count = 0
        for pkt in pcap_reader:
            count += 1
            if count > max_packets:
                break

            if not pkt.haslayer(IP):
                continue

            ip_layer = pkt[IP]
            src_ip = ip_layer.src
            dst_ip = ip_layer.dst
            pkt_time = datetime.fromtimestamp(float(pkt.time), timezone.utc)

            # DNS resolution extraction
            if pkt.haslayer(DNS) and pkt.haslayer(DNSQR):
                dns_layer = pkt[DNSQR]
                query_name = dns_layer.qname.decode('utf-8', errors='ignore').rstrip('.')
                yield {
                    "timestamp_utc": pkt_time,
                    "category": "DNSQuery",
                    "actor": src_ip,
                    "action": "DNS_RESOLVE",
                    "target": query_name,
                    "details": {"src": src_ip, "dst": dst_ip, "proto": "UDP/53"}
                }

            # TCP/UDP connection extraction
            elif pkt.haslayer(TCP):
                tcp = pkt[TCP]
                yield {
                    "timestamp_utc": pkt_time,
                    "category": "NetworkTraffic",
                    "actor": f"{src_ip}:{tcp.sport}",
                    "action": "TCP_SESSION",
                    "target": f"{dst_ip}:{tcp.dport}",
                    "details": {"flags": str(tcp.flags), "proto": "TCP"}
                }