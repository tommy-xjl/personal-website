---
name: "Concept A — Light Scientific Editorial"
description: "Swiss-inspired scientific editorial design system with Crimson Pro display typography, warm off-white paper surfaces, and deep academic navy accents."
---

## Overview

Concept A frames Jialiang (Tommy) Xie's portfolio as a contemporary scientific monograph—pairing the intellectual authority of *Nature* and Swiss editorial grids with the clarity of modern product design. Built for principal investigators, research labs, and engineering recruiters, it relies on generous negative space, crisp 1px structural hairlines, and high-contrast serif/sans-serif tension rather than decorative cards or gradients.

## Colors

The palette anchors on deep academic navy (`primary: #002045`) against warm archival paper (`surface: #FAF9FD`) and pure white figure plates (`surface-container-lowest: #FFFFFF`), punctuated sparingly by warm bronze (`tertiary: #321B00`) for figure callouts and results.

```yaml
colors:
  primary: "#002045"
  on-primary: "#FFFFFF"
  primary-container: "#1A365D"
  on-primary-container: "#D6E3FF"
  secondary: "#555F70"
  on-secondary: "#FFFFFF"
  secondary-container: "#D9E3F8"
  on-secondary-container: "#121C2B"
  tertiary: "#633F0F"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFEEDF"
  on-tertiary-container: "#2B1700"
  background: "#FAF9FD"
  on-background: "#1A1C1E"
  surface: "#FAF9FD"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F4F3F7"
  surface-container: "#EFEDF1"
  surface-container-high: "#E9E7EB"
  on-surface: "#1A1C1E"
  on-surface-variant: "#43474E"
  outline: "#74777F"
  outline-variant: "#C4C6CF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

**Crimson Pro** brings editorial gravitas and classical proportion to display headlines and section titles. **Commissioner** provides high-legibility humanist sans-serif body copy for case studies and research summaries. **Spline Sans Mono** handles figure numbers, equation parameters, dates, and performance metrics with `tabular-nums`.

```yaml
typography:
  display-xl:
    fontFamily: "Crimson Pro"
    fontSize: 60px
    fontWeight: 600
    lineHeight: 66px
    letterSpacing: -1.2px
  display-xl-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Crimson Pro"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Crimson Pro"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Crimson Pro"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Commissioner"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop uses an asymmetric 12-column editorial grid (max-width `1280px`, `48px` outer margins, `32px` column gutters) where section indices (`FIG. 01`, `02`, etc.) anchor in a narrow left margin column while prose and figures occupy the main track. Mobile collapses cleanly to a single column with `20px` outer padding on an `8px` rhythmic scale.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 72px
```

## Elevation & Depth

Flat archival layering: hierarchy comes from hairline `1px` rules (`outline-variant`), figure plates in pure white (`surface-container-lowest`) resting on warm paper (`surface`), and crisp typographic scale. Zero drop shadows, zero blur, zero glassmorphism.

## Shapes

Architectural sharpness with minimal corner softening (`2px` to `4px`) on buttons and figure frames, evoking printed scientific plates and precision typesetting.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

Restrained editorial transitions: subtle `150ms` opacity and color shifts on index links and case-study rows, with gentle `240ms` decelerating reveals for figure captions. No bouncing, no parallax gimmicks, no decorative loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Measured, precise, and first-person academic/engineering prose. Sentence case for all headings and navigation. Technical metrics (`R² > 0.70`, `6.52% LOOCV`, `3,880+ FEA cases`) are presented plainly alongside their physical context without hyperbole.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
