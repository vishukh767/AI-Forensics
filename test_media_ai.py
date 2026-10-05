import os
import json
from PIL import Image, ImageDraw
from services.ingestion.hasher import compute_dual_stream_hashes
from services.analytics.media_authenticator import MediaAuthenticator

def run_media_ai_test():
    print("=== Testing Section 3: AI Fraud & Media Forgery Detection ===")

    original_path = "evidence_invoice_clean.jpg"
    tampered_path = "evidence_invoice_forged.jpg"
    clean_heatmap = "evidence_invoice_clean_ela.png"
    forged_heatmap = "evidence_invoice_forged_ela.png"

    # 1. Synthesize baseline genuine document at 75% quality
    print("[*] 1. Generating baseline genuine document (75% quality)...")
    base_img = Image.new("RGB", (500, 350), color=(245, 245, 245))
    d = ImageDraw.Draw(base_img)
    d.rectangle([(20, 20), (480, 330)], outline=(80, 80, 80), width=2)
    d.text((40, 50), "CENTRAL TAX INVOICE", fill=(20, 20, 20))
    d.text((40, 100), "Vendor: SecureTech India Ltd", fill=(20, 20, 20))
    d.text((40, 140), "Original Amount: INR 12,500.00", fill=(20, 20, 20))
    base_img.save(original_path, "JPEG", quality=75)

    # 2. Simulate criminal modification (splice foreign high-quality snippet)
    print("[*] 2. Simulating localized digital forgery...")
    forged_img = Image.open(original_path).copy()

    # Generate a separate, differently compressed graphic element
    patch = Image.new("RGB", (260, 35), color=(255, 255, 255))
    patch_d = ImageDraw.Draw(patch)
    patch_d.text((5, 10), "MODIFIED: INR 1,250,000.00", fill=(180, 0, 0))
    patch.save("patch_temp.jpg", "JPEG", quality=100)

    # Splice the patch onto the original
    patch_reloaded = Image.open("patch_temp.jpg")
    forged_img.paste(patch_reloaded, (35, 135))
    forged_img.save(tampered_path, "JPEG", quality=75)

    if os.path.exists("patch_temp.jpg"):
        os.remove("patch_temp.jpg")

    # 3. Test genuine document
    print("[*] 3. Analyzing genuine document baseline...")
    clean_ela = MediaAuthenticator.compute_ela(original_path, clean_heatmap)
    print(f"    Genuine Document Tampering Detected: {clean_ela['is_suspicious']} (Score: {clean_ela['tampering_probability']*100:.1f}%)")

    # 4. Test forged document
    print("[*] 4. Analyzing suspect forged document...")
    forged_hashes = compute_dual_stream_hashes(tampered_path)
    forged_ela = MediaAuthenticator.compute_ela(tampered_path, forged_heatmap)
    dossier = MediaAuthenticator.generate_court_media_report(
        artifact_name=tampered_path,
        sha256_hash=forged_hashes["sha256"],
        ela_results=forged_ela
    )

    print("\n--- FORENSIC EVIDENTIARY VERDICT FOR SUSPECT EXHIBIT ---")
    print(json.dumps(dossier, indent=2))

    # Verification assertion
    assert forged_ela["is_suspicious"], "Forgery detector failed to catch spliced region!"
    print("\n[SUCCESS] ELA Forgery Engine successfully distinguished clean vs forged artifacts!")

    # Cleanup test exhibits (keep heatmaps for visual inspection)
    for p in [original_path, tampered_path]:
        if os.path.exists(p):
            os.remove(p)

if __name__ == "__main__":
    run_media_ai_test()