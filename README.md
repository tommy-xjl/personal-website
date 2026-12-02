# Personal Website — Jialiang Xie

A personal portfolio and digital space for exploring the intersection of computation, physics, and engineering.

## Overview

This repository contains the source code for the personal website of Jialiang Xie. The website is designed to communicate academic interests, research, engineering experience, and independent projects, with an emphasis on computational physics, physical AI, robotics, and intelligent physical systems.

The project also provides a foundation for exploring modern software engineering and DevOps practices through the development and maintenance of a real-world web application.

## Purpose and Scope

The website is intended to serve as a long-term platform for professional and academic identity, technical project case studies, research communication, scientific visualization, interactive experiments, and personal exploration.

Its content and capabilities are designed to evolve without requiring fundamental changes to the underlying architecture.

## Design Philosophy

The visual identity combines scientific curiosity with editorial clarity. Immersive scientific imagery, expressive typography, restrained motion, and responsive composition support a coherent experience across devices.

The design prioritizes readability, accessibility, meaningful interaction, and authentic presentation of technical work over unnecessary visual complexity.

## Technical Foundation

| Technology | Purpose |
| --- | --- |
| React | Component-based user interfaces |
| TypeScript | Type-safe application development |
| Vite | Development tooling and production builds |
| Tailwind CSS and CSS | Styling, design tokens, and responsive layouts |
| ESLint | Static code analysis |
| Git and GitHub | Version control and development workflow |

## Engineering Principles

- **Modularity:** Separate presentation, application behavior, content, and configuration into cohesive, reusable modules.
- **Maintainability:** Prefer explicit interfaces, centralized design tokens, and documented architectural decisions.
- **Accessibility:** Support semantic markup, keyboard interaction, readable contrast, and reduced-motion preferences.
- **Responsiveness:** Adapt layouts and interactions to different viewport sizes and input methods.
- **Quality and reliability:** Use appropriate static analysis, testing, code review, and automated delivery practices as defined in the project documentation.
- **Privacy and integrity:** Protect confidential information, respect third-party rights, and present personal and research content accurately.

## Getting Started

### Prerequisites

- Node.js compatible with the dependencies declared in `package.json`
- npm
- Git

### Installation

```bash
git clone https://github.com/tommy-xjl/personal-website.git
cd personal-website
npm ci
```

### Local Development

```bash
npm run dev
```

Open the local URL printed by the development server.

### Code Quality

```bash
npm run lint
```

Refer to `package.json` and the project documentation for additional validation commands.

### Production Build

```bash
npm run build
npm run preview
```

The preview command serves the production build locally for verification.

## Development Workflow

The project follows GitHub Flow. Changes are scoped through issues, implemented on dedicated branches, validated locally, and submitted through pull requests for review before integration into the main branch.

Development conventions, quality requirements, and deployment decisions are maintained in the project documentation. GitHub Issues and pull requests provide the authoritative record of development progress.

## Documentation

| Document | Purpose |
| --- | --- |
| [Architecture](docs/architecture.md) | Technical architecture and engineering decisions |
| [Design](docs/design.md) | Visual identity, interaction, and responsive design principles |
| [Product](docs/product.md) | Product scope and functional requirements |
| [Agent Guidelines](AGENTS.md) | Development conventions and AI-assisted engineering guidelines |

## License

The original software source code in this repository is licensed under the [MIT License](LICENSE), unless otherwise indicated.

Personal photographs, résumé content, biographical materials, original research content, and other non-software personal materials are excluded from this grant unless explicitly licensed otherwise. All rights are reserved in such original personal materials.

Third-party software, fonts, images, and other assets remain subject to their respective licenses and copyright notices.

## Author

**Jialiang Xie**

[GitHub](https://github.com/tommy-xjl)
