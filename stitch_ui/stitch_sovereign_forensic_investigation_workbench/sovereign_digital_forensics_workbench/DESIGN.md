---
name: Sovereign Digital Forensics Workbench
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353943'
  surface-container-lowest: '#0a0e17'
  surface-container-low: '#181b25'
  surface-container: '#1c1f29'
  surface-container-high: '#262a34'
  surface-container-highest: '#31353f'
  on-surface: '#dfe2ef'
  on-surface-variant: '#bbc9cd'
  inverse-surface: '#dfe2ef'
  inverse-on-surface: '#2c303a'
  outline: '#859397'
  outline-variant: '#3c494c'
  surface-tint: '#2fd9f4'
  primary: '#8aebff'
  on-primary: '#00363e'
  primary-container: '#22d3ee'
  on-primary-container: '#005763'
  inverse-primary: '#006877'
  secondary: '#45dfa4'
  on-secondary: '#003825'
  secondary-container: '#00bd85'
  on-secondary-container: '#00452e'
  tertiary: '#ffd785'
  on-tertiary: '#402d00'
  tertiary-container: '#f2b719'
  on-tertiary-container: '#654a00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#a2eeff'
  primary-fixed-dim: '#2fd9f4'
  on-primary-fixed: '#001f25'
  on-primary-fixed-variant: '#004e5a'
  secondary-fixed: '#68fcbf'
  secondary-fixed-dim: '#45dfa4'
  on-secondary-fixed: '#002114'
  on-secondary-fixed-variant: '#005137'
  tertiary-fixed: '#ffdf9f'
  tertiary-fixed-dim: '#f9bd22'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5c4300'
  background: '#0f131c'
  on-background: '#dfe2ef'
  surface-variant: '#31353f'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 2rem
    fontWeight: '600'
    lineHeight: 2.5rem
    letterSpacing: -0.025em
  headline-xl-mobile:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: 2rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: 2rem
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 1.25rem
    fontWeight: '500'
    lineHeight: 1.75rem
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '500'
    lineHeight: 1.5rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
  body-md:
    fontFamily: Geist
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.25rem
  body-sm:
    fontFamily: Geist
    fontSize: 0.75rem
    fontWeight: '400'
    lineHeight: 1rem
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.125rem
    letterSpacing: 0em
  mono-data-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '400'
    lineHeight: 0.875rem
    letterSpacing: 0.02em
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.05em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: 0.875rem
    letterSpacing: 0.06em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.625rem
    fontWeight: '500'
    lineHeight: 0.75rem
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 0.75rem
  gutter-desktop: 1rem
  margin: 0.75rem
  margin-desktop: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.375rem
  space-md: 0.75rem
  space-lg: 1.25rem
  space-xl: 1.75rem
---

## Brand & Style
This design system embodies the high-stakes world of sovereign cyber defense, digital forensics, and chain-of-custody verification. It bridges military-grade operational security with formal legal rigor under statutory standards such as the Bharatiya Sakshya Adhiniyam (BSA) 2023.

The interface prioritizes high-density data parsing, low ocular fatigue during protracted night-shift incident responses, and immutable accountability. The aesthetic fuses a **technical command-line precision** with **high-contrast cyber-defense ergonomics**:
- **Palette & Atmosphere:** Dark tactical canvas built on deep slate-950 and slate-900, accented by narrow-aperture neon emitters (cyan, emerald, amber, and indigo) signaling distinct forensic operational states.
- **Micro-Interactions:** Deterministic, snappy transitions (50–120ms) with no playful rubber-banding or soft ambient drift.
- **Visual Stance:** Monospaced data integrity registers, segmented bit-arrays, glowing bounding borders, and physical security cues such as air-gap lockouts, tamper-evident seals, and hardware token statuses.

## Colors
The color architecture operates under a strict role-based semantics model engineered for zero-error signal recognition in low-light environments.

- **Primary (`#22d3ee` / Cyan-400):** Terminal telemetry, active packet traces, focus rings, primary action commands, and high-priority active inspection pathways.
- **Secondary (`#34d399` / Emerald-400):** Verified state, cryptographic bit-invariance, validated SHA-256/SHA-512 hashes, active chain-of-custody signatures, and positive air-gap interlocks.
- **Tertiary (`#fbbf24` / Amber-400):** Tamper warnings, volatile memory discrepancies, hypothesis flags, uncommitted forensic notes, and quarantine warnings.
- **Auxiliary Intelligence (`#6366f1` / Indigo-500):** Correlation pipelines, automated graph clustering, neural timeline analysis, and AI assistant actions.
- **Neutral Canvas (`#090d16` / Slate-950 base, scaling to `#0f172a` Slate-900 surface):** Deep spectral black-blue substrates preventing pixel glare and framing data tables with structural isolation.
- **Critical Alert (`#f87171` / Red-400):** Signature mismatches, physical seal breaches, corrupted metadata blocks, and unauthorized process injections.

## Typography
Typography is functional instrumentation. Layouts mix the high-clarity proportional sans **Geist** for structural headlines, labels, and system UI dialogs with the strict tabular metrics of **JetBrains Mono** for payload traces, disassembly, hex views, timestamps, and cryptographic hashes.

- **Monospace Enforcements:** All timestamps (ISO-8601 UTC with microsecond accuracy), memory offsets (`0x0000FFFF`), hashes, IP addresses, and digital signature tokens must be rendered in `JetBrains Mono` with tabular numerals enabled (`font-variant-numeric: tabular-nums`).
- **Legal & Admissibility Text:** Evidentiary certifiers, Section 63 BSA 2023 affidavits, and court-admissible metadata blocks require uppercase sub-headers with strict letter-spacing (`label-md` or `label-sm` with `0.06em` tracking).
- **Scale Compression:** Mobile and viewport-constrained sidebars drop headlines to `-mobile` tokens to prevent horizontal overflow in multi-pane inspection layouts.

## Layout & Spacing
The layout follows a **dense fluid-docking grid system** tailored for multi-monitor workstations, field laptops, and high-DPI cyber operations consoles.

- **Grid Architecture:** Multi-column layout that shifts from a 4-column flow on mobile field-collector tools, to 8 columns on tactical tablets, up to a 16- or 24-column layout on 4K multi-pane forensic workstations.
- **Dockable Sub-panes:** Sidebars (Artifact Tree, Hex Stream, Correlation Graph, Case Logbook) collapse into fixed-width toolbars (48px) or expand to fluid data inspectors.
- **Vertical Rhythm:** Tight component paddings (`space-xs` and `space-sm`) prioritize data density. No decorative white space is permitted inside artifact tables or timeline grids.
- **Screen Reflow:**
  - **Desktop (>= 1440px):** Simultaneous triple-pane view (Directory / Analysis / Telemetry & Chain of Custody).
  - **Tablet (768px - 1439px):** Split pane with slide-over verification logs.
  - **Mobile (< 768px):** Stacked single-pane with fixed status bars for air-gap and hardware token health.

## Elevation & Depth
Depth is created through **tonal stacking, structural edge delineation, and selective luminescence**, not organic drop shadows.

- **Surface Tiers:**
  - **Canvas Base (`#090d16`):** The foundational substrate behind all dockable frames.
  - **Surface Container Low (`#0f172a`):** Pane containers, data table bodies, and persistent tool strips.
  - **Surface Container High (`#1e293b`):** Modals, inspect drawers, context menus, and elevated trace overlays.
- **Border-Centric Structure:** Panes are demarcated by 1px solid borders (`rgba(148, 163, 184, 0.12)`). Active, focused, or alert modules transition their borders to 1px cyan or amber with localized edge glows:
  - *Standard Active Border:* `border: 1px solid #22d3ee; box-shadow: 0 0 12px -2px rgba(34, 211, 238, 0.25);`
  - *Tamper Alert Border:* `border: 1px solid #fbbf24; box-shadow: 0 0 14px -2px rgba(251, 191, 36, 0.3);`
  - *Verified Cryptographic Frame:* `border: 1px solid #34d399; box-shadow: 0 0 10px -2px rgba(52, 211, 153, 0.2);`
- **Backdrop Filters:** Context menus and floating HUD palettes utilize `backdrop-filter: blur(12px)` over `rgba(15, 23, 42, 0.85)` to maintain visual reference to underlying payload byte streams.

## Shapes
Geometry is clipped, tactical, and architectural. Roundedness defaults to `1` (Soft), yielding subtle 0.25rem (4px) radii on utility inputs and panels to mitigate harshness while preserving the feel of military avionics and terminal consoles.

- **Cards & Panes:** `rounded-sm` (4px). Structural containers maintain near-orthogonal perimeters to maximize screen real estate and data alignment.
- **Forensic Badges & Status Indicators:** Chamfered corners (using 4px clip-paths or 2px radii) to communicate formal technical verification.
- **Buttons & System Controls:** 4px radii (`rounded-sm`). Pill shapes are prohibited to avoid looking like consumer software.
- **Input Fields & Command Prompts:** 2px to 4px outer radii with sharp internal separator dividers.

## Components

### Buttons & Action Triggers
- **Primary Cyber Action:** Background `#22d3ee`, text `#090d16`, font `JetBrains Mono` bold uppercase. Hover: background `#67e8f9`, box-shadow `0 0 14px rgba(34,211,238,0.45)`.
- **Secondary Ghost Control:** Background `rgba(30, 41, 59, 0.6)`, border `1px solid rgba(148, 163, 184, 0.2)`, text `#e2e8f0`. Hover: border `1px solid #22d3ee`, text `#22d3ee`.
- **Destructive/Quarantine Action:** Background `rgba(239, 68, 68, 0.1)`, border `1px solid #ef4444`, text `#fca5a5`. Hover: background `#ef4444`, text `#090d16`.

### Forensic Badges & Bit-Invariant Seals
- **Verified Seal:** Background `rgba(52, 211, 153, 0.1)`, border `1px solid #34d399`, text `#34d399`. Prefixed with a locked key/check icon; contains hash algorithm and truncate digest (`SHA256: 4f8a...9c01`).
- **BSA 2023 Certificate Tag:** Monospaced label displaying statutory compliance (`BSA-SEC-63-VALID`), high-contrast dark badge with an amber or emerald indicator dot denoting affidavit readiness.

### Air-Gap & Hardware Status Indicators
- **Air-Gapped Status Pin:** Fixed-position pill badge. When active: border `1px solid #34d399`, pulse dot `#34d399`, text `ISOLATED // NO UPLINK`. When network tethered: border `1px solid #f87171`, pulse dot `#f87171`, text `ONLINE // UNPROTECTED`.
- **Write-Blocker Status:** Persistent hardware block status displaying `HW-WB: ENGAGED` in bright emerald or `HW-WB: BYPASS` in flashing amber.

### Input Fields & Terminal Prompts
- Background `#0b1120`, border `1px solid rgba(148, 163, 184, 0.2)`. Focus: border `1px solid #22d3ee`, inset glow `0 0 0 1px #22d3ee`. Font: `JetBrains Mono`. Prefix contains path or prompt glyphs (`root@sovereign-node:~#`).

### Tables & Memory Grids
- **Header:** Sticky, background `#0f172a`, uppercase tracking, bottom border `1px solid #334155`.
- **Rows:** Alternating rows using `#090d16` and `#0d1424`. Row hover introduces a 1px left accent border of `#22d3ee` and faint cyan tint `rgba(34, 211, 238, 0.04)`.
- **Cell Padding:** Compact `0.25rem 0.5rem` to maximize vertical viewport density.

### Cards & Modular Docks
- Container built from `#0f172a` with a 1px solid border (`#1e293b`). Header bar features a drag grip, title in `Geist` medium, tool actions (export, filter, pop-out), and a status pill indicating real-time stream ingestion.