---
name: "Concept C — Interactive Physics Experience"
description: "Minimalist computational design system pairing crisp laboratory alabaster surfaces with deep teal and terracotta accents for interactive physics demonstrations."
---

## Overview

Concept C merges minimalist editorial clarity with live, meaningful computational physics demonstrations. Built around interactive HTML5 Canvas simulations—such as a real-time coupled Double Pendulum phase-space explorer and an interactive Vector Field / Streamline playground—it invites professors, researchers, and engineers to *experience* Tommy's interest in dynamics and scientific computing without sacrificing readability or navigation.

## Colors

Clean laboratory alabaster (`surface: #F7FAF8`) keeps long-form case studies effortless to read, while precision lab teal (`primary: #005C55`) and burnt terracotta (`tertiary: #7F4025`) distinguish primary trajectories, vector equilibria, and interactive controls. A dedicated dark simulation stage (`lab-surface: #101414`) frames live physics canvases for high-contrast trajectory rendering.

```yaml
colors:
  primary: "#005C55"
  on-primary: "#FFFFFF"
  primary-container: "#0F766E"
  on-primary-container: "#A3FAEF"
  secondary: "#466460"
  on-secondary: "#FFFFFF"
  secondary-container: "#C5E6E1"
  on-secondary-container: "#173532"
  tertiary: "#7F4025"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFDBCE"
  on-tertiary-container: "#370E00"
  background: "#F7FAF8"
  on-background: "#181C1C"
  surface: "#F7FAF8"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F4F3"
  surface-container: "#EBEFED"
  surface-container-high: "#E5E9E7"
  on-surface: "#181C1C"
  on-surface-variant: "#3E4947"
  outline: "#6E7977"
  outline-variant: "#BDC9C6"
  lab-surface: "#101414"
  on-lab-surface: "#E0E3E1"
  lab-accent: "#80D5CB"
  lab-trajectory: "#FFB598"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

**Red Hat Display** provides friendly yet rigorous geometric character for headlines. **Commissioner** handles readable body copy. **Red Hat Mono** renders simulation parameters ($\theta_1, \omega_2, \Delta t$), mathematical notation, and benchmark metrics cleanly.

```yaml
typography:
  display-xl:
    fontFamily: "Red Hat Display"
    fontSize: 54px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1.0px
  display-xl-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Red Hat Display"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Red Hat Display"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Red Hat Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Commissioner"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 27px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Open, balanced 12-column grid (`1280px` max-width) where interactive simulation canvases sit beside crisp parameter readouts and editorial explanations. Mobile stacks the simulation canvas above its tactile controls with `16px` margins.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Clean tonal separation between alabaster reading surfaces (`surface`) and high-contrast simulation stages (`lab-surface`), with crisp `1px` `outline-variant` borders on parameter controls.

## Shapes

Balanced, approachable geometric radii (`6px` to `12px`) for simulation stages and interactive control pills.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Physics-driven continuous `requestAnimationFrame` simulations (RK4 numerical integration) paired with `prefers-reduced-motion` static fallback states and crisp `140ms` UI control feedback.

```yaml
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Curious, lucid, and explanatory. Bridges mathematical intuition with real engineering outcomes—showing *why* physical priors and numerical methods matter in both simulation and production code.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
