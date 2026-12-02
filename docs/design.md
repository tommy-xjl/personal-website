# Visual & Interaction Design Specification

> **Document Status:** Authoritative design specification for the personal portfolio website.
> - **Implemented Baseline (GitHub Issue #1 on `feature/hero-section`):** Centralized Concept C + Iteration 03 design tokens (`src/theme/tokens.css`, `src/index.css`), shared fluid `.layout-frame` and `clamp()` typography, floating transparent section-aware `Header` (`src/components/layout/Header.tsx`), immersive dark Concept C `Hero` (`src/components/hero/Hero.tsx`, `src/components/hero/HeroSceneVisual.tsx`) matching Reference P2 with four switchable scenes, and the `#F7FAF8` `01 / SELECTED WORK` transition shell.
> - **Planned (Not Yet Implemented):** Interactive Light/Dark `ThemeProvider` toggle, full Education/Experience/Projects/About/Contact sections, independent `ProjectDetailPage` layouts, P1 scroll storytelling and scroll-responsive scientific backgrounds, and P2 interactive simulations, publications, and technical articles.

## 1. Purpose & Relationship to Project Docs

This document (`docs/design.md`) governs **visual identity, typography, color systems, spatial layout, motion, and interaction quality**:
- **`docs/profile.md`** — Canonical public personal, academic, professional, and project content.
- **`docs/product.md`** — Product vision, target audiences, information architecture, and P0/P1/P2 requirements.
- **`docs/architecture.md`** — Technical stack, GitHub Flow, testing, and deployment pipelines.
- **`docs/design-references/`** — Exported Google Stitch design explorations used to derive this specification:
  - `concept_c_interactive_physics_experience.md` (original Concept C color palette & spirit)
  - `concept_a_light_scientific_editorial.md` (editorial authority & academic rigor)
  - `iteration_03_google_inspired_scientific_concept_c_a.md` (Concept C + Concept A synthesis & Light/Dark token set)
  - `iteration_03_interaction_studies_typography_maintainability_spec.md` (typography variations, interaction studies A–E, modular architecture)
  - `iter_03_v1_*`, `iter_03_v2_*`, `iter_03_v3_*`, `iteration_03_five_interaction_studies_a_e.html`, `iter_03_project_detail_page_pnetsiren_gcnn.html`

---

## 2. Approved Design Direction

### Philosophy: Scientific Editorial Storytelling
The website follows a **Scientific Editorial Storytelling** philosophy tailored to an interdisciplinary Computer Science and Physics undergraduate, aspiring researcher, and engineer:
- **Concept C Foundation:** Preserve Concept C's original color palette, warm subtly tinted alabaster surfaces, youthful personality, and curious, creative scientific atmosphere.
- **Concept A Academic Credibility:** Incorporate Concept A's editorial sophistication, generous breathing room, crisp structural hairlines, and high-contrast serif/sans-serif hierarchy suitable for professors, research labs, and engineering recruiters.
- **Google Editorial Reference:** Use **Google Labs, Google DeepMind, Google Research, and Google Design** as benchmarks for visual storytelling, restrained choreography, interaction polish, and modern editorial typography.
- **Preferred Baseline:** Use **V2 — Google-Inspired Immersive** as the primary starting point, blending **V1's** academic credibility and **V3's** scroll storytelling.

### Hero Composition Direction (Approved Visual Target: Reference P2)
- **Primary Visual Reference:** **Reference P2** (the approved Google Labs-inspired dark-green immersive Hero transitioning into the Concept C light `#F7FAF8` Selected Work section) is the primary visual target for Hero proportions, typography hierarchy, integrated header, dot-matrix texture, scientific geometry, and bottom scene indicators.
- **Floating Transparent Adaptive Header:** Fixed at the top of the viewport (`position: fixed`, `z-index: 40`) with a completely transparent background (`bg-transparent`)—no solid bar, translucent panel, backdrop blur, bottom border, shadow, or Contact pill button. Navigation text and controls remain fully opaque (`opacity: 1`) and adapt smoothly via section-aware detection (`data-header-tone="dark" | "light"` using `IntersectionObserver` + scroll/resize sync, honoring `prefers-reduced-motion`) between light foreground colors over dark sections and dark foreground colors over light sections.
- **Full-Width Immersive Stage:** Occupies ~82–88% of initial viewport height so the opening Hero and the `01 / SELECTED WORK` / `From curiosity to discovery.` transition below appear cleanly on desktop.
- **Left-Aligned Foreground Typography:** Two-line expressive editorial serif `Jialiang` / `Xie.` (`~88–120px` responsive desktop scale, `~0.92–0.96` tight line-height) beneath a small uppercase `COMPUTER SCIENCE & PHYSICS · UBC` label in muted scientific teal, followed by the concise single-sentence introduction and a single warm off-white `Explore my work` pill button. Keep degree titles, expected graduation dates, bio paragraphs, and research-interest badges out of the Hero.
- **Continuous Dark-Green Depth & Dot Matrix:** Rich Concept C dark-green gradient (`#101414`, `#173532`, `#466460`, `#80D5CB`, `#FFB598`) with visible green depth across both halves (never crushing the left half to flat black), overlaid by an evenly distributed `~14–18px` scientific dot-matrix texture (`#80D5CB`) spanning both Header and Hero.
- **Right-Half Geometric Artwork & Minimal Controls:** Multi-ellipse overlapping spherical geometry with subtle dotted outer circular boundary (`#80D5CB`) and a muted terracotta wave (`#FFB598`) beneath, paired with four minimal bottom-centered circular scene indicators (`Physics`, `Engineering`, `Computation`, `Exploration`) without a bottom caption strip.
- **Anti-Patterns (Explicitly Avoid):**
  - Traditional resume-style two-column Hero layouts
  - Small framed or bordered scientific illustration cards as the dominant Hero visual
  - Generic developer portfolio templates and boilerplate hero cards
  - Dashboard-style interfaces (KPI widgets, dense sidebar chrome, metric walls)
  - Unconventional "scientific" navigation that breaks standard usability expectations
  - Excessive badges, borders, and technical labels crowding the Hero
  - Scroll hijacking or forced scroll locking
  - Random decorative particle effects, excessive animation, or visual clutter
  - Misleading or exaggerated scientific visualizations/claims

---

## 3. Color System & Theme Specification

`docs/design-references/concept_c_interactive_physics_experience.md` is the **canonical foundational color reference** for the website's visual identity. This specification (`docs/design.md`) remains the authoritative specification for the hybrid design direction—combining Concept C's exact color tokens with Concept A's academic credibility, V2's Google-inspired immersive composition, and the editorial serif typography pairing (`Newsreader`, `Manrope`, `JetBrains Mono`).

All color tokens below are extracted directly from **Concept C** (`concept_c_interactive_physics_experience.md`) and **Iteration 03** (`iteration_03_google_inspired_scientific_concept_c_a.md`).

### Light Mode Tokens (Concept C Preserved)

| Token | Hex | Intended Role |
| --- | --- | --- |
| `primary` | `#005C55` | Precision lab teal for primary actions, key links, active indicators |
| `on-primary` | `#FFFFFF` | Text/icons placed on `primary` |
| `primary-container` | `#0F766E` | Subtle accent container fills |
| `on-primary-container` | `#A3FAEF` | Text/icons on `primary-container` |
| `secondary` | `#466460` | Muted slate-teal for secondary actions and metadata |
| `on-secondary` | `#FFFFFF` | Text/icons on `secondary` |
| `secondary-container` | `#C5E6E1` | Soft teal tint for tags, badges, and active pills |
| `on-secondary-container` | `#173532` | Text/icons on `secondary-container` |
| `tertiary` | `#7F4025` | Warm burnt terracotta for scientific highlights and secondary accents |
| `on-tertiary` | `#FFFFFF` | Text/icons on `tertiary` |
| `tertiary-container` | `#FFDBCE` | Warm blush-terracotta container tint |
| `on-tertiary-container` | `#370E00` | Text/icons on `tertiary-container` |
| `background` / `surface` | `#F7FAF8` | Warm laboratory alabaster page canvas |
| `on-background` / `on-surface` | `#181C1C` | Primary dark ink text |
| `surface-container-lowest` | `#FFFFFF` | Elevated cards and figure plates |
| `surface-container-low` | `#F1F4F3` | Subtle section banding and recessed panels |
| `surface-container` | `#EBEFED` | Standard container surfaces |
| `surface-container-high` | `#E5E9E7` | Higher-emphasis container surfaces |
| `on-surface-variant` | `#3E4947` | Secondary body copy, captions, and subheadings |
| `outline` | `#6E7977` | Accessible structural borders and subtle icons |
| `outline-variant` | `#BDC9C6` | Crisp `1px` hairlines and card dividers |
| `error` | `#BA1A1A` | Error states (where applicable) |
| `on-error` | `#FFFFFF` | Text/icons on `error` |

#### Concept C Dark Stage & Immersive Hero Gradient Tokens
Extracted directly from `concept_c_interactive_physics_experience.md`:
- `lab-surface`: `#101414` — Primary dark Hero canvas and directional text-legibility scrim
- `on-secondary-container`: `#173532` — Deep laboratory teal midtone for the immersive Hero gradient
- `secondary`: `#466460` — Atmospheric teal lift and subtle structural hairlines
- `lab-accent`: `#80D5CB` — Luminous teal highlights, primary dark-stage CTA fill, and optical wave/field accents
- `lab-trajectory`: `#FFB598` — Warm terracotta accents for trajectory curves and scene category labels
- `on-lab-surface`: `#E0E3E1` — Crisp light ink on the dark Hero stage
- **Light Editorial Transition:** Light editorial sections directly below the dark Hero return to Concept C's original `surface` (`#F7FAF8`).

### Dark Mode Tokens (Iteration 03 Obsidian-Teal Companion)

| Token | Hex | Intended Role |
| --- | --- | --- |
| `primary` | `#76D7CB` | Luminous lab teal for primary actions and active links |
| `on-primary` | `#003732` | Text/icons on `primary` |
| `primary-container` | `#0F766E` | Accent container fill |
| `on-primary-container` | `#A3FAEF` | Text/icons on `primary-container` |
| `secondary` | `#ACCDC8` | Muted mint-slate for secondary UI elements |
| `on-secondary` | `#173532` | Text/icons on `secondary` |
| `secondary-container` | `#2A4744` | Dark teal tag/pill container |
| `on-secondary-container` | `#C5E6E1` | Text/icons on `secondary-container` |
| `tertiary` | `#FFB598` | Soft terracotta-coral highlight accent |
| `on-tertiary` | `#552007` | Text/icons on `tertiary` |
| `tertiary-container` | `#7F4025` | Warm dark terracotta container |
| `on-tertiary-container` | `#FFDBCE` | Text/icons on `tertiary-container` |
| `background` / `surface` | `#0E1514` | Deep obsidian-teal primary canvas |
| `on-background` / `on-surface` | `#E2EAE8` | Crisp warm off-white body/heading text |
| `surface-container-lowest` | `#0A100F` | Deepest recessed stage |
| `surface-container-low` | `#161F1E` | Elevated dark card / banded section surface |
| `surface-container` | `#1D2726` | Interactive container surface |
| `on-surface-variant` | `#B8C7C4` | Secondary text and captions |
| `outline` | `#889794` | Control borders and secondary icons |
| `outline-variant` | `#2C3B39` | Subtle `1px` dark dividers |

> **Token Derivation Rule:** Any additional semantic tokens not defined in the extracted Concept C / Iteration 03 references (such as Dark Mode `error` or `surface-container-high`) must not be guessed here; they will be derived consistently from this palette and WCAG-contrast-verified during implementation.

---

## 4. Typography System

### Preferred Initial Pairing (V2 Starting Point — Flexible & Reversible)
- **Editorial Serif:** **Newsreader** — Used for hero statements, display headlines, and major section headings to deliver warm editorial personality with academic gravitas.
- **Modern Sans-Serif:** **Manrope** — Used for navigation, body prose, project summaries, and UI controls for crisp readability across screen sizes.
- **Technical Monospace:** **JetBrains Mono** — Used sparingly for figure labels, dates, technical parameters, and quantitative metrics (paired with `tabular-nums` where appropriate).

> **Starting-Point Note:** This V2 pairing is the preferred initial direction, not an irreversible lock-in. If implementation testing favors higher academic formality or denser mathematical notation, the Iteration 03 documented alternatives—**V1** (`Source Serif 4` / `IBM Plex Sans` / `IBM Plex Mono`) and **V3** (`STIX Two Text` / `Inter` / `IBM Plex Mono`)—serve as pre-vetted alternatives.

### Reference Type Scale (Iteration 03 Baseline)
- `display-xl`: `56px` / `62px` line-height, `-1.0px` tracking, weight `600` (mobile: `32px` / `38px`, `-0.4px`)
- `headline-lg`: `34px` / `40px` line-height, `-0.4px` tracking, weight `600` (mobile: `26px` / `32px`, `-0.2px`)
- `headline-md`: `26px` / `32px` line-height, `-0.2px` tracking, weight `500`
- `title-lg`: `19px` / `26px` line-height, weight `600`
- `body-lg`: `16px` / `26px` line-height, weight `400`
- `body-md`: `14px` / `22px` line-height, weight `400`
- `label-lg`: `14px` / `20px` line-height, `0.1px` tracking, weight `600`
- `mono-md`: `13px` / `18px` line-height, `0.2px` tracking, weight `500`
- `mono-sm`: `12px` / `16px` line-height, `0.3px` tracking, weight `500`

### Typographic Conventions
- Use **sentence case** for navigation, section headings, and project titles for an authentic academic/editorial voice.
- Keep line lengths comfortable for reading long-form case studies (`~60–72` characters).

---

## 5. Layout, Spacing, Elevation & Shape

- **Shared Fluid Alignment Frame (`.layout-frame`):** Header, Hero foreground content, Selected Work, About, and Contact share a single centralized container (`max-width: var(--layout-max-width)` at `136rem` / `2176px`) with fluid horizontal gutters (`--layout-gutter: clamp(1.25rem, 4.5vw, 5.5rem)`). This avoids overly narrow desktop centering on `1440px`–`2560px` displays while keeping long-form reading paragraphs constrained (`~38ch–60ch`).
- **Fluid Responsive Typography & Height:** Hero display typography (`--text-hero-display: clamp(3.25rem, min(2rem + 5.6vw, 12svh), 8.25rem)`) and Hero minimum height (`--hero-min-height: clamp(31rem, 84svh, 64rem)`) scale smoothly against both viewport width and `svh` height, expanding naturally when content requires more room without clipping on short laptops (`1280×720`) or tiny viewports (`320×568`).
- **Independent Scientific Artwork Scaling:** The Hero visual extends edge-to-edge across the full viewport width while the right-hand geometric artwork scales fluidly on wide displays and progressively softens into an atmospheric background layer on narrower screens without obscuring text or causing horizontal overflow.
- **Navigation & Anchor Offset:** Conventional horizontal navigation (`About`, `Projects`, `Contact`) with fluid link spacing across desktop, tablet, and standard phones (`>= 380px`), switching to a compact, keyboard-accessible mobile drawer only on very narrow screens (`< 380px`) rather than prematurely collapsing on standard mobile or tablet screens. Apply `scroll-padding-top: var(--header-offset)` on `html` so anchor navigation never hides section headings beneath the fixed Header.
- **Spacing Scale (Baseline):** `4px` (`xs`), `8px` (`sm`), `16px` (`md`), `24px` (`lg`), `32px` (`xl`), `48px` (`2xl`), `64px` (`3xl`), plus fluid vertical section rhythm (`--section-py: clamp(3.25rem, 6.5svh, 5.75rem)`).
- **Elevation & Depth:** Prefer clean tonal surface stepping (`surface` → `surface-container-low` → `surface-container-lowest`) and `1px` `outline-variant` hairlines over heavy drop shadows or glassmorphism.
- **Radii (Baseline):** `0px` (`none`), `4px` (`sm`), `8px` (`DEFAULT`), `12px` (`md`), `16px` (`lg`), `9999px` (`full` pills for primary CTAs and Hero scene switchers).

---

## 6. Hero Section Specification

- **Approved Visual Target:** Matches **Reference P2**—a full-width immersive dark-green Hero occupying roughly **82–90% of the initial viewport height**, seamlessly integrated with a transparent top Header and transitioning into the `#F7FAF8` (`01 / SELECTED WORK` · `From curiosity to discovery.`) editorial section below.
- **Header Integration:** Fixed floating transparent overlay (`Jialiang Xie` left; `About`, `Projects`, `Contact` text links right) sitting directly over the dark-green Hero gradient and dot-matrix texture with `opacity: 1` foreground text—no white bar, no backdrop blur, no bottom border, no shadow, and no Contact pill button. Transitions cleanly to dark foreground ink (`#181C1C`) when scrolling over `#F7FAF8` sections below.
- **Typography Hierarchy (P2):**
  - Eyebrow: `COMPUTER SCIENCE & PHYSICS · UBC` (small uppercase monospace in muted scientific teal)
  - Primary Headline: `Jialiang` / `Xie.` (two-line editorial serif at `~88–120px` responsive desktop scale, tight `~0.94` line-height, warm off-white `#F7FAF8`)
  - Concise Introduction: `Exploring the physical world through computation, physics, and engineering.`
  - Primary CTA: Single warm off-white `#F7FAF8` pill button (`Explore my work`) with dark green `#173532` text navigating to `#projects`.
  - Excluded from Hero (preserved in profile data for future About/Education sections): expected graduation date, long degree title, bio paragraphs, and research-interest badges.
- **Gradient, Dot Matrix & Scientific Artwork:**
  - Rich Concept C dark-green gradient (`#101414`, `#173532`, `#466460`) with visible green depth across both left and right halves (Hero stays dark even in global Light Mode).
  - Full-surface `14–18px` dot-matrix texture (`#80D5CB` at low opacity) covering Header and Hero evenly.
  - Right-half decorative scientific geometry (overlapping translucent `#80D5CB` elliptical curves forming a spherical cage, subtle dotted circular boundary, and a muted `#FFB598` terracotta wave beneath; repositioned on mobile so foreground text stays legible).
- **Data-Driven Switchable Visual Scenes & Controls:** Supports `Physics`, `Engineering`, `Computation`, and `Exploration` via four minimal, bottom-centered circular carousel indicators (off-white active dot, muted translucent teal inactive dots; keyboard-accessible; no bottom caption bar). Scenes support optional approved photography (`imageSrc`) or lightweight SVG geometric artwork.
- **Modularity:** The Header, Hero, scientific artwork, and scene data remain independently replaceable without altering downstream page sections.

---

## 7. Scroll Storytelling *(Experience Enhancement — Exploration Required)*

> **Prototype Gap Note:** Effective scroll storytelling was **not satisfactorily demonstrated in the existing Stitch prototypes** and must be explored and refined directly during implementation.

- **Design Goals:**
  - Google-inspired progressive content reveals as visitors scroll through narrative sections and case studies.
  - Restrained parallax depth and coordinated text-visual transitions that reinforce comprehension rather than distracting from reading.
- **Non-Negotiable Constraints:**
  - **Preserve normal browser scrolling** at all times.
  - **Do not use scroll hijacking** (no forced snapping, locked scroll wheels, or overridden scroll inertia).
  - Degrade cleanly to instant/static visibility when `prefers-reduced-motion: reduce` is enabled.

---

## 8. Scientific Background *(Experience Enhancement — Exploration Required)*

> **Prototype Gap Note:** Subtle, authentic scientific backgrounds were **not satisfactorily demonstrated in the existing Stitch prototypes** and require dedicated visual and technical exploration during implementation.

- **Visual Inspiration:** Low-contrast, theme-aware background textures and subtle geometric motifs inspired by real scientific domains:
  - Crystal lattices
  - Atomic and molecular structures
  - Electron probability distributions
  - Orbital trajectories
  - Vector fields
  - Mathematical geometry
- **Behavior & Restraint:**
  - Must act strictly as **atmospheric texture** supporting the page mood—never competing with foreground typography or reducing text contrast.
  - Explore subtle, restrained scroll-responsive transformations (e.g., gentle coordinate shift or phase/opacity modulation) where appropriate.
  - **Avoid:** Random floating particle effects, noisy animated backgrounds, excessive continuous motion, or decorative formulas/graphics that make misleading scientific claims.
  - Must provide a clean static state under `prefers-reduced-motion`.

---

## 9. Interaction Design — Exploration Library (Iteration 03 Studies A–E)

The five interaction studies defined in Iteration 03 serve as an **exploration library** during development. **Do not implement every proposed option**; select, prototype, and refine only the most coherent, performant, and accessible candidates.

| Study | Domain | Candidate Options in Exploration Library | Selection Guidance |
| --- | --- | --- | --- |
| **A** | **Hero Scene Transitions** | `A1` Pill carousel crossfade · `A2` Swipe/drag stage · `A3` Shared-element caption transition | Pick one primary transition model supporting pointer, touch, and keyboard switching. |
| **B** | **Scientific Background Motion** | `B1` Static 24px dot matrix · `B2` Subtle cursor-responsive lattice opacity · `B3` Scroll-linked coordinate parallax | Explore low-contrast scientific motif options; default to calm, non-distracting motion. |
| **C** | **Scroll Storytelling** | `C1` Progressive `IntersectionObserver` stagger · `C2` Sticky visual chaptering · `C3` Editorial rule unfurl | Combine restrained reveal/chaptering where helpful while preserving native scrolling. |
| **D** | **Project Opening Transitions** | `D1` Shared-element card morph · `D2` Editorial sheet slide-up · `D3` Instant route crossfade | Prioritize fast, reliable navigation to independent project detail pages. |
| **E** | **Theme Transitions (Light ↔ Dark)** | `E1` 180ms tonal crossfade · `E2` Circular View Transitions API aperture · `E3` `E₀ / E₁` state-shift transition | Ensure instant readability and graceful fallback on browsers without View Transitions API. |

### Baseline Motion Tokens (Iteration 03)
- `state-change`: `180ms`, `0ms` delay, `ease-out`
- `surface-enter`: `320ms`, `0ms` delay, `cubic-bezier(0.2, 0.8, 0.2, 1)`
- All motion tokens must respect `prefers-reduced-motion: reduce`.

---

## 10. Maintainability, Modularity & Accessibility

1. **Decoupled Module Boundaries:** Keep each major layer independently maintainable and replaceable:
   - **Hero** (replaceable without altering page sections or data schemas)
   - **Scientific Background** (layered independently behind content)
   - **Theme System** (Light/Dark tokens, persistence, system-preference detection)
   - **Motion System** (reusable reveal/transition primitives + reduced-motion hook)
   - **Content Data** (typed structured data derived from `docs/profile.md`)
   - **Project Detail Pages** (reusable case-study layout fed by structured project entries)
2. **Centralized Design Tokens:** Manage colors, typography, spacing, radii, and motion timings through centralized tokens rather than hardcoded per-component values.
3. **Accessibility & Responsiveness:**
   - Full keyboard navigation across header, mobile drawer, Hero scene switcher, project cards, and theme toggle.
   - Verified color contrast in both Light and Dark themes.
   - Consistent responsive behavior across mobile, tablet, and desktop viewports.

---

## 11. Decision Classification

| Category | Items |
| --- | --- |
| **1. Approved Design Principles** | • **Reference P2** as the approved primary visual target for the Hero composition, integrated transparent dark Header, two-line `Jialiang / Xie.` hierarchy, full-surface dot matrix, spherical multi-ellipse + terracotta wave artwork, bottom-centered dot indicators, and `#F7FAF8` Selected Work transition.<br>• *Scientific Editorial Storytelling* philosophy combining Concept C's warmth/palette with Concept A's academic credibility.<br>• Concept C's canonical colors (`#101414`, `#173532`, `#466460`, `#80D5CB`, `#FFB598`, `#F7FAF8`, `#E0E3E1`) with the Hero remaining dark-green in global Light Mode and light editorial sections returning to `#F7FAF8`.<br>• Intentional Light and Dark modes.<br>• Conventional, accessible navigation (no dashboard UI or unconventional navigation).<br>• Native browser scrolling preserved (no scroll hijacking).<br>• Honest, non-misleading visuals; no random particles, no fabricated photos, and no excessive animation.<br>• Independent maintainability across Header, Hero, artwork, background, theme, motion, content, and project pages via centralized tokens. |
| **2. Preferred Starting Points** | • **V2 — Google-Inspired Immersive** layout/atmosphere blended with V1's academic credibility and V3's scroll storytelling.<br>• Initial font pairing: **Newsreader** (editorial serif), **Manrope** (modern sans-serif), **JetBrains Mono** (technical monospace).<br>• Iteration 03 Light/Dark palette tokens and baseline spacing/type/motion scales. |
| **3. Flexible Implementation Decisions** | • Exact choice of interaction study variant from Studies **A–E** (select and refine the best option rather than implementing all).<br>• Final font adjustments (e.g., switching to V1 or V3 typography pairings if testing warrants).<br>• Specific CSS/token wiring (CSS custom properties + Tailwind integration) and routing structure for project pages.<br>• Derived edge tokens not in the original reference (e.g., Dark Mode `error` or extra surface steps), subject to WCAG contrast checks. |
| **4. Features Requiring Further Exploration** | • **Scroll Storytelling:** Progressive reveals, restrained parallax, editorial transitions, and coordinated text-image motion (not satisfactorily solved in Stitch prototypes).<br>• **Scientific Background:** Low-contrast crystal lattice, atomic/molecular, electron probability, orbital, vector field, or mathematical geometry motifs and subtle scroll-responsive transformations (not satisfactorily solved in Stitch prototypes).<br>• **Switchable Hero Scene Visuals:** Visual compositions and future photography integration across Physics, Engineering, Computation, and Personal Exploration scenes. |
| **5. Future Enhancements (P2)** | • Interactive physics simulations (e.g., live canvas numerical integrators).<br>• Interactive robotics visualizations.<br>• Dedicated research publications section.<br>• Technical articles / long-form writing section.<br>• Experimental interactive scientific or Physical AI web experiences. |
