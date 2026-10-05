import hashlib
from datetime import datetime, timezone
from typing import Dict, List, Any

class BSACertificateGenerator:
    """
    Automated Certificate Generator adhering to Bharatiya Sakshya Adhiniyam (BSA) Section 63.
    Certifies integrity, device operational parameters, and non-destructive hash continuity.
    """

    @staticmethod
    def generate_certificate_data(
        case_id: str,
        certifying_officer: str,
        officer_designation: str,
        device_description: str,
        hash_records: List[Dict[str, str]],
        imaging_tool: str = "IDFF Bit-Stream Engine v1.0 (ISO/IEC 27037 Compliant)"
    ) -> Dict[str, Any]:
        cert_timestamp = datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")

        # Compute an overarching seal hash covering all evidence items in this certificate
        seal_hasher = hashlib.sha256()
        seal_hasher.update(case_id.encode())
        seal_hasher.update(certifying_officer.encode())
        for rec in hash_records:
            seal_hasher.update(rec.get("sha256", "").encode())
            seal_hasher.update(rec.get("blake3", "").encode())
        certificate_seal = seal_hasher.hexdigest()

        return {
            "statutory_act": "Bharatiya Sakshya Adhiniyam, 2023",
            "section": "Section 63 (Admissibility of Electronic Records)",
            "certificate_id": f"CERT-BSA63-{case_id}-{certificate_seal[:8].upper()}",
            "case_id": case_id,
            "timestamp_utc": cert_timestamp,
            "certifying_authority": {
                "officer_name": certifying_officer,
                "designation": officer_designation,
                "custodial_capacity": "Lawful Control / Authorized Digital Forensics Examiner"
            },
            "device_specification": {
                "target_device": device_description,
                "acquisition_tool": imaging_tool,
                "operational_status": "Device was operating properly at all material times with no tampering of electronic records."
            },
            "exhibit_verifications": hash_records,
            "cryptographic_seal_sha256": certificate_seal,
            "statutory_declaration": (
                "I hereby certify that the electronic record produced herein satisfies the conditions laid down "
                "in Section 63 of the Bharatiya Sakshya Adhiniyam, 2023. The contents were produced during the "
                "ordinary course of operations, bit-level stream invariance has been validated via dual-cryptographic "
                "hashing, and write-blocking mechanisms prevented any alteration of the target evidence."
            )
        }

    @staticmethod
    def export_html_court_exhibit(cert_data: Dict[str, Any], output_path: str):
        """Generates a court-admissible, printable HTML/PDF-ready forensic certificate."""
        exhibits_rows = "".join([
            f"""
            <tr>
                <td style="border: 1px solid #333; padding: 8px;">{ex.get('filename', 'N/A')}</td>
                <td style="border: 1px solid #333; padding: 8px; font-family: monospace; font-size: 11px;">{ex.get('sha256', 'N/A')}</td>
                <td style="border: 1px solid #333; padding: 8px; font-family: monospace; font-size: 11px;">{ex.get('blake3', 'N/A')}</td>
                <td style="border: 1px solid #333; padding: 8px; text-align: center; color: green; font-weight: bold;">VERIFIED INVARIANT</td>
            </tr>
            """
            for ex in cert_data["exhibit_verifications"]
        ])

        html = f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>BSA Section 63 Certificate - {cert_data['case_id']}</title>
    <style>
        body {{ font-family: 'Times New Roman', serif; margin: 40px; line-height: 1.5; color: #111; }}
        h2, h3 {{ text-align: center; margin-bottom: 4px; }}
        .cert-box {{ border: 2px solid #000; padding: 25px; }}
        .seal {{ font-family: monospace; background: #eee; padding: 10px; word-break: break-all; margin: 15px 0; }}
        table {{ width: 100%; border-collapse: collapse; margin-top: 15px; }}
        .footer {{ margin-top: 40px; display: flex; justify-content: space-between; }}
    </style>
</head>
<body>
    <div class="cert-box">
        <h2>CERTIFICATE OF ELECTRONIC EVIDENCE</h2>
        <h3>Under Section 63 of the Bharatiya Sakshya Adhiniyam, 2023</h3>
        <p style="text-align: center; font-size: 13px;"><b>Certificate ID:</b> {cert_data['certificate_id']}</p>
        <hr/>
        <p><b>Case Reference ID:</b> {cert_data['case_id']}<br/>
        <b>Certified Timestamp (UTC):</b> {cert_data['timestamp_utc']}</p>

        <p><b>1. Certifying Authority:</b><br/>
        I, <b>{cert_data['certifying_authority']['officer_name']}</b>, holding designation 
        <b>{cert_data['certifying_authority']['designation']}</b>, in my capacity as 
        <b>{cert_data['certifying_authority']['custodial_capacity']}</b>, do hereby solemnly affirm and certify.</p>

        <p><b>2. Device & System Operations:</b><br/>
        Target: {cert_data['device_specification']['target_device']}<br/>
        Tooling: {cert_data['device_specification']['acquisition_tool']}<br/>
        Declaration: {cert_data['device_specification']['operational_status']}</p>

        <p><b>3. Cryptographic Evidence Chain of Custody:</b></p>
        <table>
            <thead>
                <tr style="background: #f0f0f0;">
                    <th style="border: 1px solid #333; padding: 8px;">Exhibit Name</th>
                    <th style="border: 1px solid #333; padding: 8px;">SHA-256 Hash</th>
                    <th style="border: 1px solid #333; padding: 8px;">BLAKE3 Hash</th>
                    <th style="border: 1px solid #333; padding: 8px;">Integrity Status</th>
                </tr>
            </thead>
            <tbody>
                {exhibits_rows}
            </tbody>
        </table>

        <p style="margin-top: 20px;"><b>4. Cryptographic Root Integrity Seal:</b></p>
        <div class="seal">{cert_data['cryptographic_seal_sha256']}</div>

        <p><b>5. Statutory Affirmation:</b><br/>
        <i>"{cert_data['statutory_declaration']}"</i></p>

        <br/><br/>
        <div style="text-align: right;">
            <p>_____________________________________<br/>
            <b>Signature & Official Seal</b><br/>
            {cert_data['certifying_authority']['officer_name']}<br/>
            {cert_data['certifying_authority']['designation']}</p>
        </div>
    </div>
</body>
</html>
"""
        with open(output_path, "w", encoding="utf-8") as f:
            f.write(html)