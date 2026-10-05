import os
from PIL import Image, ImageChops, ImageEnhance
import numpy as np

class MediaAuthenticator:
    """
    Forensic analyzer for detecting digital image tampering,
    splicing, and compression anomalies in court exhibits.
    """

    @staticmethod
    def compute_ela(image_path: str, output_path: str, quality: int = 90) -> dict:
        if not os.path.exists(image_path):
            raise FileNotFoundError(f"Evidence file not found: {image_path}")

        original = Image.open(image_path).convert('RGB')
        temp_resaved = image_path + ".tmp_resaved.jpg"

        try:
            # Save copy at fixed reference quality
            original.save(temp_resaved, 'JPEG', quality=quality)
            resaved = Image.open(temp_resaved)

            # Calculate pixel-level difference
            ela_image = ImageChops.difference(original, resaved)

            # Generate visible visual contrast heatmap for court exhibit
            extrema = ela_image.getextrema()
            max_diff = max([ex[1] for ex in extrema])
            scale_factor = 255.0 / max(max_diff, 1)

            enhanced = ImageEnhance.Brightness(ela_image).enhance(scale_factor)
            enhanced.save(output_path, 'PNG')

            # Convert to grayscale array for localized statistical analysis
            diff_arr = np.asarray(ela_image.convert('L'), dtype=np.float32)

            # Measure global mean and peak localized deviation
            mean_err = float(np.mean(diff_arr))
            max_err = float(np.max(diff_arr))
            p95_err = float(np.percentile(diff_arr, 95))

            # Grid-based localized variance inspection (split into 16x16 blocks)
            h, w = diff_arr.shape
            bh, bw = max(h // 16, 4), max(w // 16, 4)
            block_means = []
            for i in range(0, h - bh + 1, bh):
                for j in range(0, w - bw + 1, bw):
                    block_means.append(np.mean(diff_arr[i:i+bh, j:j+bw]))

            block_variance = float(np.var(block_means)) if block_means else 0.0

            # If certain blocks diverge sharply from background, indicate tampering
            tampering_score = min(1.0, (block_variance * 4.0) + (max_err / 255.0 * 0.4))
            is_suspicious = tampering_score >= 0.20

            return {
                "ela_heatmap_path": output_path,
                "mean_compression_error": round(mean_err, 4),
                "peak_deviation": round(max_err, 4),
                "block_discrepancy_variance": round(block_variance, 4),
                "tampering_probability": round(tampering_score, 4),
                "is_suspicious": is_suspicious,
                "scientific_rationale": (
                    "Localized compression gradient mismatch detected across block partitions, "
                    "consistent with secondary spliced text or copy-move modification."
                    if is_suspicious else
                    "Uniform compression degradation observed across image canvas. "
                    "No localized digital splicing detected."
                )
            }
        finally:
            if os.path.exists(temp_resaved):
                os.remove(temp_resaved)

    @staticmethod
    def generate_court_media_report(artifact_name: str, sha256_hash: str, ela_results: dict) -> dict:
        return {
            "exhibit_name": artifact_name,
            "sha256": sha256_hash,
            "forensic_technique": "Error Level Analysis (ELA) & Localized Compression Gradient Inspection",
            "tampering_detected": ela_results["is_suspicious"],
            "confidence_rating": f"{ela_results['tampering_probability'] * 100:.1f}%",
            "heatmap_evidence_artifact": ela_results["ela_heatmap_path"],
            "expert_notes": ela_results["scientific_rationale"]
        }