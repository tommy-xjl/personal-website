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
| Application Architecture | Static Frontend Application, Single-page Portfolio |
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
