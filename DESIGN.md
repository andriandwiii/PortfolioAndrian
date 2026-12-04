# Design Direction — Porto Andrian

> Reading this as: Editorial full-stack, mobile, IoT & AI engineering portfolio for recruiters, technical leads, and SME clients, in an **Obsidian & Archival Paper** Swiss-grid architectural style, dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

## Dial & Liveliness Contract

- **ENERGY 2:** Editorial contrast between structured typography, hairline drafting grids, and focused color accents without visual clutter.
- **RHYTHM 2:** Alternating section architectures (viewport split hero, master-detail split workbench, 2-column dossier matrix, chronological split chronicle, inverted high-contrast credentials band, studio contact footer) with varied density rather than uniform 3-card rows.
- **MOTION 1:** Functional entrance and active-tab transitions driven by `framer-motion` under `<MotionConfig reducedMotion="user">`, paired with `@media (prefers-reduced-motion: reduce)` CSS overrides. No infinite pulse animations or decorative loops.

## Purpose-Gate Decisions (antislop Record)

- **Color Palette (R-29, R-25):** Three neutral structural surfaces (`void`, `slatebase`, `slateelev`) plus inverted high-contrast showcase band (`paper`, `paperlight`, `contrastink`) and one vermilion brand accent (`ember` on primary surfaces, `contrastember` on inverted surfaces) with `volt` reserved strictly for measurable engineering metrics and live focus states. Every interactive and readable color pair is verified at >= 4.5:1 normal text contrast in both Dark Mode (`html.dark`) and Light Mode (`:root`).
- **Typography (R-06):**
  - `Syne` (`600, 700, 800`): Geometric display headlines (`h1`–`h3`) for engineering identity and numeric emphasis.
  - `Instrument Serif` (`italic 400`): Editorial emphasis span paired inside main section titles to establish contrast against sharp Swiss grotesk headings.
  - `Plus Jakarta Sans` (`400, 500, 600, 700`): Long-form bilingual body prose (`id`/`en`) for high legibility at 14px–17px.
  - `JetBrains Mono` (`400, 500, 600, 700`): Index codes (`PRJ-01`), dates, coordinates, stack tags, and telemetry readouts; tracking capped cleanly without excessive letter-spacing bloat.
  - `'Times New Roman', Times, Georgia, serif`: Used exclusively on the single-column ATS Resume sheet (`ResumeModal`) for crisp document readability and standard corporate/ATS print parity.
- **Drafting Grid Texture (R-07):** `.bg-atelier-grid` (64px) and `.bg-paper-grid` (48px) are used exclusively on Hero, Credentials Vault, and Contact Studio bands as low-opacity (`~5%`) drafting reference lines reinforcing the Swiss technical-dossier motif.
- **Glows & Blurs (R-01, R-10):** Ambient gradient orb blurs are omitted in favor of crisp architectural borders. `backdrop-filter` is limited strictly to the fixed top masthead and active modal backdrops (`<= 2` layers per screen).
- **Elevation & Shadows (R-12):** Drawers, modals, and workbench panels rely on crisp `1px`–`2px` hairline borders instead of generic blur drop shadows (`shadow-2xl`). Tactile offset rules (`4px`/`8px` solid border offset) are reserved for the archival paper `CredentialsVault` cards and modal.
- **Iconography & Arrows (R-08):** Directional arrows are restricted to external navigation (`ArrowUpRightIcon`) and sequential next/prev navigation (`ArrowLeftIcon`/`ArrowRightIcon`); contact email actions use `MailIcon` and `CopyIcon`, zoom inspection uses `ZoomInIcon`, and CV actions use `FileTextIcon`/`PrinterIcon`.
- **Status Indicators (R-19):** Pulsing status dots and unlabelled indicator circles are omitted; availability is communicated via direct label text.

