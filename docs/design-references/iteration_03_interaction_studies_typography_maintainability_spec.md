# Iteration 03 — Google-Inspired Scientific Portfolio Specification

This document outlines the typography alternatives, five interaction studies (A–E), and modular React + TypeScript + Vite architecture for **Jialiang (Tommy) Xie**, built on the original **Concept C** palette and **Concept A** academic credibility.

---

## 1. Typography Alternatives Across the Three Variations

| Variation | Editorial Serif | Modern Sans | Technical Mono | Personality |
| :--- | :--- | :--- | :--- | :--- |
| **V1 · Scientific Editorial** | `Source Serif 4` | `IBM Plex Sans` | `IBM Plex Mono` | Highest academic & research lab credibility |
| **V2 · Google-Inspired Immersive** | `Newsreader` | `Manrope` | `JetBrains Mono` | Warm, youthful, expressive Google Labs / DeepMind feel |
| **V3 · Scientific Scroll Experience** | `STIX Two Text` | `Inter` | `IBM Plex Mono` | Crisp mathematical & scientific publication precision |

---

## 2. Five Interaction Studies (A–E)

Each study is demonstrated interactively in `html/Iter03_InteractionStudies.html` on the canvas:

- **A — Hero Scene Transition:** (A1) Pill carousel crossfade, (A2) Swipe/drag stage, (A3) Shared-element caption transition.
- **B — Scientific Background Motion:** (B1) Static 24px dot matrix, (B2) Subtle cursor-responsive lattice opacity, (B3) Scroll-linked coordinate parallax.
- **C — Scroll Storytelling:** (C1) Progressive `IntersectionObserver` stagger, (C2) Sticky visual chaptering (demonstrated in V3), (C3) Editorial rule unfurl.
- **D — Project Opening Transition:** (D1) Shared-element card morph, (D2) Editorial sheet slide-up, (D3) Instant route crossfade into `PnetSIRENCaseStudy.html`.
- **E — Theme Transition (Light ↔ Dark):** (E1) 180ms tonal crossfade, (E2) Circular View Transitions API aperture, (E3) `E₀ / E₁` state-shift transition.

---

## 3. Modular React + TypeScript + Vite Architecture

To guarantee long-term maintainability on GitHub Pages without rewriting the site as new projects and publications are added:

```text
src/
├── data/
│   ├── profile.ts          # Verified bio, UBC coursework, contact, resume link
│   ├── heroScenes.ts       # Switchable Physics / Engineering / Computation scenes
│   └── projects.ts         # Typed case study entries (overview, problem, method, results)
├── theme/
│   ├── tokens.css          # Concept C Light & Dark CSS variables
│   └── ThemeProvider.tsx   # Independent Light/Dark state + reduced-motion hook
├── components/
│   ├── layout/             # Header, Footer, ScientificBackground (replaceable)
│   ├── hero/               # ImmersiveHero (swappable independently of page body)
│   ├── projects/           # ProjectPreviewCard + ProjectDetailPage
│   └── motion/             # RevealSection, StickyStoryChapter
└── pages/
    ├── HomePage.tsx
    └── ProjectDetailPage.tsx
```

Every layer (Hero, Scientific Background, Motion System, Theme System, Content Data) is decoupled—allowing you to swap the Hero or add new research case studies in minutes.
