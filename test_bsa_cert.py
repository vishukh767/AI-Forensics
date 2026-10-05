import os
import json
from services.legal.bsa_certificate import BSACertificateGenerator

def run_certificate_test():
    print("=== Testing Section 7: BSA Section 63 Certificate Generator ===")

    # Mock sample evidence exhibits
    sample_exhibits = [
        {
            "filename": "primary_drive_image.e01",
            "sha256": "79025817401624470be62c6e2b9215ed5056203729ce2958e7c169c6e26b4a60",
            "blake3": "6f9f6ad0014cdeb1bd8652093cc572a9fe9906e6453bc16ddf798c3196f06a35"
        },
        {
            "filename": "evidence_invoice_forged_ela.png",
            "sha256": "feab9b5420363fc49ead7f629d7101334cef42d9060c1a6aaba41675b9338975",
            "blake3": "b2c90a1e345ff8203847291a0cde098192847201948291048201938572019482"
        }
    ]

    print("[*] 1. Compiling statutory certificate data...")
    cert = BSACertificateGenerator.generate_certificate_data(
        case_id="CR-CYBER-2026-001",
        certifying_officer="Inspector R. K. Sharma",
        officer_designation="Senior Digital Forensic Examiner, Cyber Cell",
        device_description="Dell Precision 5820 Workstation (S/N: 8872-CYBER-IN)",
        hash_records=sample_exhibits
    )

    print(f"    [+] Generated: {cert['certificate_id']}")
    print(f"    [+] Cryptographic Seal: {cert['cryptographic_seal_sha256']}")

    output_file = "BSA_Section63_Certificate_CR-CYBER-2026-001.html"
    print(f"[*] 2. Exporting printable court document to '{output_file}'...")
    BSACertificateGenerator.export_html_court_exhibit(cert, output_file)

    assert os.path.exists(output_file), "Certificate output file was not created!"
    assert os.path.getsize(output_file) > 500, "Certificate file is empty!"

    print(f"\n[SUCCESS] Section 7 Statutory Certificate generated at: {os.path.abspath(output_file)}")

if __name__ == "__main__":
    run_certificate_test()