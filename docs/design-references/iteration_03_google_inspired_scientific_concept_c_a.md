---
name: "Iteration 03 — Google-Inspired Scientific"
description: "Concept C's warm alabaster, lab teal, and terracotta palette combined with Concept A's academic authority and Google DeepMind/Labs editorial storytelling."
---

## Overview

Iteration 03 returns to the original Concept C foundation—warm, curious, youthful, and human—elevated with Concept A's academic credibility and the editorial polish of Google DeepMind, Google Research, and Google Labs. Conventional, intuitive navigation anchors a rich narrative featuring switchable scientific Hero scenes, restrained dot-matrix and orbital textures, and progressive scroll storytelling across Light and Dark modes.

## Colors

Preserves Concept C's signature warm alabaster (`#F7FAF8`), deep lab teal (`#005C55`), and warm terracotta (`#7F4025`) in Light Mode, paired with a scientifically inspired deep obsidian-teal Dark Mode (`#0E1514`, `#161F1E`, `#76D7CB`, `#FFB598`).

```yaml
colors:
  light:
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
    on-surface: "#181C1C"
    on-surface-variant: "#3E4947"
    outline: "#6E7977"
    outline-variant: "#BDC9C6"
  dark:
    primary: "#76D7CB"
    on-primary: "#003732"
    primary-container: "#0F766E"
    on-primary-container: "#A3FAEF"
    secondary: "#ACCDC8"
    on-secondary: "#173532"
    secondary-container: "#2A4744"
    on-secondary-container: "#C5E6E1"
    tertiary: "#FFB598"
    on-tertiary: "#552007"
    tertiary-container: "#7F4025"
    on-tertiary-container: "#FFDBCE"
    background: "#0E1514"
    on-background: "#E2EAE8"
    surface: "#0E1514"
    surface-container-lowest: "#0A100F"
    surface-container-low: "#161F1E"
    surface-container: "#1D2726"
    on-surface: "#E2EAE8"
    on-surface-variant: "#B8C7C4"
    outline: "#889794"
    outline-variant: "#2C3B39"
```

## Typography

**Source Serif 4** (with **Newsreader** and **STIX Two Text** explored in Variations 02 and 03) provides scientific editorial gravitas for headlines and personal statements. **IBM Plex Sans** (alongside **Manrope** / **Inter**) ensures effortless legibility for navigation and long-form case studies. **IBM Plex Mono** (alongside **JetBrains Mono**) is reserved sparingly for figure labels and technical metadata.

```yaml
typography:
  display-xl:
    fontFamily: "Source Serif 4"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -1.0px
  display-xl-mobile:
    fontFamily: "Source Serif 4"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Source Serif 4"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Source Serif 4"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Source Serif 4"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 19px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Classic, intuitive editorial layout (`1280px` max-width) with generous whitespace, subtle low-contrast dot-matrix and coordinate textures, and modular section boundaries.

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

Tonal surface stepping (`surface` → `surface-container-low` → `surface-container-lowest`) with crisp `1px` `outline-variant` borders.

## Shapes

Restrained, refined radii (`4px`–`16px`) with pill (`9999px`) controls for Hero scene switchers and primary CTAs.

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

Choreographed, restrained motion: smooth crossfades between Hero scenes, progressive `IntersectionObserver` scroll reveals, and subtle background parallax—always honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
```

## Voice & Content Strategy

Warm, intellectually rigorous, and clear. Projects open into dedicated editorial case-study pages without cluttering the homepage.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
