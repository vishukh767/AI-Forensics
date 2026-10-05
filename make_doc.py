import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

doc = docx.Document()

for s in doc.sections:
    s.top_margin = Inches(0.8)
    s.bottom_margin = Inches(0.8)
    s.left_margin = Inches(0.8)
    s.right_margin = Inches(0.8)

# Color Palette
COLOR_PRIMARY = RGBColor(0x0A, 0x25, 0x40)     # Navy
COLOR_SECONDARY = RGBColor(0x02, 0x84, 0xC7)   # Cyan / Blue
COLOR_TEXT = RGBColor(0x33, 0x41, 0x55)        # Slate text

def add_header(title, subtitle):
    p = doc.add_paragraph()
    r1 = p.add_run(title + "\n")
    r1.font.bold = True
    r1.font.size = Pt(20)
    r1.font.color.rgb = COLOR_PRIMARY
    
    r2 = p.add_run(subtitle)
    r2.font.italic = True
    r2.font.size = Pt(11)
    r2.font.color.rgb = COLOR_SECONDARY
    p.paragraph_format.space_after = Pt(16)

def add_slide_section(slide_no, slide_name, guidance):
    h = doc.add_paragraph()
    r = h.add_run(f"Slide {slide_no}: {slide_name}")
    r.font.bold = True
    r.font.size = Pt(14)
    r.font.color.rgb = COLOR_PRIMARY
    h.paragraph_format.space_before = Pt(12)
    h.paragraph_format.space_after = Pt(2)
    
    gp = doc.add_paragraph()
    gr = gp.add_run(f"Presentation Focus: {guidance}")
    gr.font.italic = True
    gr.font.size = Pt(10)
    gr.font.color.rgb = COLOR_SECONDARY
    gp.paragraph_format.space_after = Pt(6)

add_header("IDFF: Case-Study Slide Deck Blueprint", "SUTRAM 2026 Idea Submission Alignment")

# Slide 3
add_slide_section("03", "Proposed Solution (Case Study Approach)", "Tell the story in 10 seconds. Show what happens to real cases without IDFF vs with IDFF.")
doc.add_paragraph(
    "1. The Problem (The Case of the Tampered Evidence):\n"
    "   • An incident occurs; disk dumps and network logs are seized.\n"
    "   • Running tools altered file metadata, and cloud-based parsing risked evidentiary leaks.\n"
    "   • In court, the defence challenged the chain of custody, causing the evidence to be ruled inadmissible under Section 63 BSA.\n\n"
    "2. The IDFF Solution:\n"
    "   • Non-Destructive Ingest: Dual hashes (SHA-256 + BLAKE3) are locked instantly at intake.\n"
    "   • Unified Timeline: Network, event log, and disk artifacts merge into one CASE/UCO attack story.\n"
    "   • Local Copilot: Invariant search with exact hash citations for every answer.\n"
    "   • One-Click Admissibility: Instantly generates the court-ready Section 63 BSA certificate."
)

# Slide 4
add_slide_section("04", "Technical Approach (Flowchart & Architecture)", "Avoid code snippets. Use a 4-step horizontal pipeline diagram.")
doc.add_paragraph(
    "Visual Flow to Include on Slide:\n"
    "[Seize & Hash Exhibit] ──► [Normalize to CASE/UCO 2.0] ──► [Correlate & Investigate] ──► [BSA 63 Legal PDF]\n\n"
    "• Stage 1 (Intake): Non-destructive dual-stream hashing (SHA-256 + BLAKE3) under ISO/IEC 27037.\n"
    "• Stage 2 (Storage): ClickHouse analytical columnar ledger with microsecond precision.\n"
    "• Stage 3 (Analysis): Air-gapped Cytoscape attack graph + Copilot RAG + ELA Media Forgery Lab.\n"
    "• Stage 4 (Legal Proof): Automated Section 63 admissibility certificate ready for print."
)

# Slide 5
add_slide_section("05", "Feasibility & Challenges", "Use the 4 pencil cards already present in the template.")
doc.add_paragraph(
    "• Challenge 1: Handling large disk images and PCAPs.\n"
    "  Strategy: Columnar storage in ClickHouse handles millions of rows with minimal memory usage.\n"
    "• Challenge 2: Acceptance of new tools by judicial bodies.\n"
    "  Strategy: All findings tie back to source byte hashes, not automated tool assumptions.\n"
    "• Challenge 3: False positives in image forgery detection.\n"
    "  Strategy: Error Level Analysis serves as an examiner decision-support metric rather than an autonomous verdict.\n"
    "• Challenge 4: Investigator onboarding.\n"
    "  Strategy: A zero-scroll 100vh launchpad lets examiners conduct casework without command-line dependencies."
)

# Slide 6
add_slide_section("06", "Impact & Benefits", "Highlight the four standard quadrants.")
doc.add_paragraph(
    "• Social & Judicial: Ensures trials turn on factual evidence rather than administrative procedural gaps.\n"
    "• Security & Sovereignty: Sensitive national security exhibits remain strictly within the local laboratory enclave.\n"
    "• Economic: Built on open frameworks, removing expensive proprietary tool suites and external cloud fees.\n"
    "• Operational: Unifies 3 separate investigation environments into a single, cohesive interface."
)

doc.save("IDFF_Simplified_Pitch_Deck.docx")
print("[OK] Created 'IDFF_Simplified_Pitch_Deck.docx' successfully.")