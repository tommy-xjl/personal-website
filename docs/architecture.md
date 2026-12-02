# Personal Website — Technical Architecture

This document defines the overall technical architecture of the personal website project, maps the mentor's requirements to engineering tasks, and records the selected technology stack and project scope. Phase identifiers (P00–P11) are consistent with the project implementation guide.

## 0.1 System Architecture

```mermaid
flowchart TD
    A["01 · Local Development<br/>VS Code · Codex · Node.js · React · TypeScript · Tailwind<br/>P00–P03"]
    B["02 · Source Control<br/>GitHub Issues → Feature Branch → Pull Request<br/>P02–P03"]
    C["03A · Code Review<br/>CodeRabbit + Human Review"]
    D["03B · CI Quality Gate<br/>ESLint · Typecheck · Vitest · Build"]
    M["Checks Passed · Squash Merge to main"]
    E["04 · Build Pipeline<br/>GitHub Actions → Vite → dist/ → SHA-identified Artifact<br/>P06"]
    F["05 · Release Pipeline / Staging<br/>Deploy to Independent Test Site → Verify Version → Playwright E2E<br/>P07–P08"]
    G["06 · Production<br/>GitHub Pages · Custom Domain · HTTPS<br/>P08–P09"]
    H["07 · Analytics & Operations<br/>GA4 · Documentation · Versioning · Rollback · Acceptance<br/>P10–P11"]
    A -->|Commit / Push| B
    B -->|Automatically Triggered by PR| C
    B -->|Automatically Triggered by PR| D
    C --> M
    D --> M
    M --> E
    E -->|Same Build Artifact| F
    F -->|Release Only if Tests Pass; Otherwise Stop| G
    G -->|Visitor Traffic| H
```

### Architecture Components

| Component | Engineering Responsibility | Project Phase |
| --- | --- | --- |
| 01 · Local Development | Develop the application locally using VS Code, Codex, Node.js, React, TypeScript, and Tailwind CSS. | P00–P03 |
| 02 · Source Control | Manage tasks through GitHub Issues, implement changes on short-lived feature branches, and submit changes through pull requests. | P02–P03 |
| 03A · Code Review | Use CodeRabbit for automated code review and combine its feedback with human review to determine whether changes should be accepted. | P05 |
| 03B · CI Quality Gate | Run ESLint, TypeScript type checking, Vitest, and build verification at the pull request stage. Merge changes only after the required quality checks pass. | — |
| 04 · Build Pipeline | After changes are merged into `main`, use GitHub Actions and Vite to generate the `dist/` directory and produce a build artifact identified by the Git commit SHA. | P06 |
| 05 · Release Pipeline / Staging | Deploy the build artifact to an independent test site, verify the deployed version, and run Playwright end-to-end (E2E) tests. | P07–P08 |
| 06 · Production | After staging tests pass, deploy the same build artifact to the production site using GitHub Pages, a custom domain, and HTTPS. | P08–P09 |
| 07 · Analytics & Operations | Collect visitor analytics through GA4 and maintain documentation, version management, rollback procedures, and project acceptance verification. | P10–P11 |

### Core Engineering Principles

- **GitHub Flow:** Manage changes using short-lived feature branches and pull requests. After the required checks pass, squash-merge changes into `main`.
- **Quality Gate:** Pull requests automatically trigger code review and CI checks. Changes that fail the required checks must not proceed through the normal merge process.
- **Build Once, Deploy Multiple Times:** Generate a single build artifact identified by the Git commit SHA in the official build pipeline. Staging and production must use the same artifact rather than rebuilding independently. Builds executed during pull request validation are quality checks, not official release artifacts.
- **Environment Separation:** Use two independent GitHub Pages sites for staging (the test environment) and production.
- **Release Gate:** Automatically deploy to production only after the staging version has been verified and Playwright E2E tests have passed. Stop the release pipeline if testing fails.

## 0.2 Requirements Traceability

| Original Mentor Requirement | Engineering Implementation | Project Phase |
| --- | --- | --- |
| Git best practices for code merging | GitHub Flow, Pull Requests, Squash Merge, Rulesets | P02, P05 |
| PR bot reviews generated code | CodeRabbit | P05 |
| Build pipeline | GitHub Actions, Vite, Build Artifacts | P06 |
| Release pipeline | GitHub Actions, Playwright, Automated Deployment | P08 |
| Test/prod environments | Two independent GitHub Pages sites | P07, P08 |
| Personal website | React, TypeScript, Tailwind CSS | P03 |
| Hosted on a domain | DNS, Custom Domain, HTTPS | P09 |
| GitHub backed and open source | Public Repository, MIT License | P02 |
| Auto deploy after merge | CI/CD Workflow | P06, P08 |
| Start on GitHub Pages | GitHub Pages Hosting | P07 |
| Add analytics | Google Analytics 4 | P10 |
| Claude/Codex | VS Code + Codex | P01 |

## 0.3 Technology Stack

| Component | Technical Decision |
| --- | --- |
| Application Architecture | Static Frontend Application (Homepage & Independent Project Detail Pages) |
| Programming Language / Frontend / Styling | TypeScript / React / Tailwind CSS |
| Build Tooling / Dependency Management | Vite / Node.js 24 LTS / npm |
| Git Workflow | GitHub Flow, Short-lived Feature Branches, Squash Merge |
| Code Review | CodeRabbit + Human Review |
| Static Analysis | ESLint + TypeScript |
| Unit / Component / E2E Testing | Vitest / React Testing Library / Playwright |
| CI/CD | GitHub Actions |
| Hosting | Two independent GitHub Pages sites |
| Deployment Strategy | Build Once, Deploy Multiple Times |
| Analytics | Google Analytics 4 |

### Project Scope

This project adopts a static frontend application architecture and uses a personal portfolio website as the vehicle for implementing a complete engineering workflow covering source control, code review, testing, building, releasing, and operations.

**Out of Scope:**

- Next.js
- Backend servers
- Databases
- User authentication
- Docker
- Kubernetes
- AWS

The mentor specifies the engineering objectives. The specific technologies listed above are implementation choices selected for this project, not mandatory tools prescribed by the mentor.

---

## 0.4 Frontend Application Architecture (Planned)

To support the requirements in `docs/product.md` and the design system in `docs/design.md` without overengineering or adding unnecessary dependencies, the frontend application follows a modular, decoupled React + TypeScript + Vite architecture.

### Resolution of Stitch Iteration 03 Duplication
The exploratory specification in `docs/design-references/iteration_03_interaction_studies_typography_maintainability_spec.md` listed `ProjectDetailPage` under both `src/components/projects/` and `src/pages/`. That duplication is resolved here by enforcing a strict separation between **route pages** and **reusable UI components**:
- `src/pages/` owns **route-level page containers** (`HomePage.tsx`, `ProjectDetailPage.tsx`, `NotFoundPage.tsx`), responsible for route parameters, page-level headings/landmarks, document title updates, and focus management.
- `src/components/projects/` owns **reusable project UI components** (`ProjectCard.tsx`, case-study section blocks, metadata badges) consumed by `HomePage` and `ProjectDetailPage`, never route-level page wrappers.

### Planned Module Structure

```text
src/
├── data/               # Typed personal, academic, and project data derived from docs/profile.md
│   ├── profile.ts      # Education, experience, skills, interests, and public links
│   ├── projects.ts     # Structured project entries (summary, approach, maturity, caveats)
│   └── heroScenes.ts   # Switchable Physics / Engineering / Computation scene definitions
├── theme/              # Centralized design tokens and independent Light/Dark theme state
│   ├── tokens.css      # CSS custom properties for colors, typography, spacing, radii, motion
│   └── ThemeProvider.tsx
├── router/             # Lightweight, zero-dependency GitHub Pages-compatible hash router
│   └── hashRouter.ts   # Route parsing, navigation helpers, and section-scroll coordination
├── components/
│   ├── layout/         # Header, Footer, MobileNav, and replaceable ScientificBackground
│   ├── hero/           # Independently replaceable modular Hero and scene switcher
│   ├── projects/       # Reusable ProjectCard and case-study presentation blocks
│   └── motion/         # Reusable RevealSection, scroll-storytelling primitives, useReducedMotion
├── pages/
│   ├── HomePage.tsx
│   ├── ProjectDetailPage.tsx
│   └── NotFoundPage.tsx
├── App.tsx             # Root shell wiring ThemeProvider, layout, background, and router
└── main.tsx            # Application entry point
```

### Module Responsibilities & Dependency Discipline
- **Typed Content Layer (`src/data/`):** Separates verified content (sourced strictly from `docs/profile.md`) from presentation components so adding projects or future publications/articles requires only structured data updates.
- **Modular Hero & Replaceable Background (`src/components/hero/`, `src/components/layout/`):** The Hero section and scientific background layer are isolated behind clean props and CSS token contracts, allowing either to be redesigned or swapped without refactoring homepage sections or routing.
- **Native-First Motion (`src/components/motion/`):** Implements progressive scroll storytelling and transitions using native browser APIs (`IntersectionObserver`, `matchMedia`, CSS transitions/transforms) rather than introducing heavy animation libraries.

---

## 0.5 Routing Strategy & GitHub Pages Compatibility (Planned)

### Deployment Constraints
- **Static File Hosting:** GitHub Pages serves static files directly and does not support custom server-side URL rewrite rules.
- **Build Once, Deploy Multiple Times:** The official pipeline produces a single `dist/` artifact (`base: './'` in `vite.config.ts`) that is deployed to both an independent staging GitHub Pages site (which may live under a repository subpath) and a production custom-domain site without rebuilding.

### Selected Strategy: Hash-Based Routing (`#/` and `#/projects/<slug>`)
The application will use lightweight hash-based routing managed in `src/router/` with zero additional routing dependencies:
- **Homepage Route:** `#/`
- **Independent Project Detail Pages:** `#/projects/<slug>` (e.g., `#/projects/eduscheduler`, `#/projects/pnetsiren-surrogate`)
- **Direct URL Access & Page Refresh Behavior:** Because browsers never send the URL fragment (`#...`) to the server, directly opening, bookmarking, sharing, or refreshing `/#/projects/<slug>` always requests `index.html` from GitHub Pages and receives an HTTP `200` response—preventing GitHub Pages `404` errors without server rewrites or `404.html` redirect workarounds.
- **Staging / Production Parity:** Hash routing + relative asset paths (`base: './'`) work identically whether served from a GitHub Pages project subpath in staging or a custom domain root in production using the exact same build artifact.
- **In-Page Section Navigation:** Clicking homepage navigation links (e.g., Education, Experience, Projects, Contact) navigates to `#/` if currently on a project detail page, then programmatically scrolls smoothly to the target section ID—avoiding conflicts between route hashes (`#/projects/...`) and DOM anchor IDs (`#contact`).
- **Unknown Route Fallback:** Unrecognized route hashes or unknown project slugs render `NotFoundPage.tsx` with clear navigation back to `#/`.

### Deferred Alternative
- **History API (`BrowserRouter`) + `404.html` Redirect Hack:** Deferred because direct visits or page refreshes to `/projects/<slug>` on GitHub Pages return an initial HTTP `404` before client-side script redirection, degrade SEO/link reliability, and complicate subpath vs. custom-domain parity under the *Build Once, Deploy Multiple Times* requirement. A dedicated router library may be evaluated later only if P2 multi-level routing demands it.

---

## 0.6 Cross-Cutting Architecture: Tokens, Theming, Accessibility & Motion (Planned)

- **Centralized Design Tokens (`src/theme/tokens.css`):** Defines CSS custom properties for Light and Dark color palettes (Concept C / Iteration 03 tokens from `docs/design.md`), typography families/scales, spacing, corner radii, and motion timings, mapped cleanly for use with Tailwind CSS v4.
- **Independent Light/Dark Theme Management (`ThemeProvider.tsx`):** Detects `prefers-color-scheme` on initial load, persists explicit user choices in `localStorage`, and toggles a root theme attribute/class without coupling page components to persistence logic.
- **Accessibility:** Enforces semantic HTML landmarks (`header`, `nav`, `main`, `footer`), one `<h1>` per view, full keyboard operability (mobile drawer, Hero scene switcher, theme toggle, project links), visible focus rings, and programmatic focus reset/announcement on route changes between `HomePage` and `ProjectDetailPage`.
- **Reduced-Motion Support:** A shared `useReducedMotion` hook paired with `@media (prefers-reduced-motion: reduce)` ensures scroll storytelling reveals, Hero scene transitions, theme transitions, and scientific background motion fall back cleanly to static states. Native browser scrolling is always preserved (zero scroll hijacking).

---

## 0.7 Implementation Status: Current vs. Planned

| Status | Scope in Repository |
| --- | --- |
| **Currently Implemented** | • React 19, TypeScript, Vite 8, and Tailwind CSS v4 project scaffold (`package.json`, `vite.config.ts` with `base: './'`).<br>• Static quality commands (`npm run lint` via ESLint, `npm run build` via `tsc -b && vite build`).<br>• Centralized design, fluid layout, and reduced-motion tokens (`src/theme/tokens.css`, `src/index.css` `.layout-frame`).<br>• Typed profile and Hero scene data (`src/data/profile.ts`, `src/data/heroScenes.ts`).<br>• Floating transparent section-aware `Header` (`src/components/layout/Header.tsx`), modular switchable dark Concept C `Hero` (`src/components/hero/Hero.tsx`, `src/components/hero/HeroSceneVisual.tsx`) matching Reference P2, and `#F7FAF8` placeholder `#projects`, `#about`, and `#contact` sections (`src/App.tsx`).<br>• Synchronized canonical documentation (`AGENTS.md`, `docs/profile.md`, `docs/product.md`, `docs/design.md`, `docs/architecture.md`). |
| **Planned (Not Yet Implemented)** | • Interactive Light/Dark `ThemeProvider` toggle (`src/theme/ThemeProvider.tsx`) and full Dark Mode page sections.<br>• Typed `src/data/projects.ts` case studies, `src/components/projects/`, GitHub Pages-compatible hash router (`src/router/`), and `src/pages/` (`HomePage`, `ProjectDetailPage`, `NotFoundPage`).<br>• Full Education, Experience, About, Resume access, and Contact content.<br>• Reusable `src/components/motion/` scroll storytelling primitives and replaceable page-wide `ScientificBackground` (P1), plus P2 interactive physics/robotics simulations.<br>• Vitest + React Testing Library unit/component test suite and Playwright E2E test suite.<br>• GitHub Actions CI/CD workflows, staging/production GitHub Pages deployments, custom domain/HTTPS, and GA4 analytics. |
