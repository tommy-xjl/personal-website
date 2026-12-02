# Project Engineering Guidelines

## Project Goal
Build and maintain an open-source personal portfolio website with a complete software engineering and CI/CD workflow.

## Technology Stack
React, TypeScript, Vite, Tailwind CSS, npm, GitHub Actions,
ESLint, Vitest, React Testing Library, Playwright, GitHub Pages.

## Development Rules
1. Follow the existing architecture and avoid unnecessary dependencies.
2. Do not introduce a backend, database, or additional frameworks without approval.
3. Work on one defined task at a time.
4. Explain the implementation plan before making significant changes.
5. Keep components modular, reusable, and understandable.
6. Write or update relevant tests when changing functionality.
7. Run relevant lint, type-check, test, and build commands before completing a task.
8. Never commit secrets, credentials, API keys, or confidential information.
9. Do not commit, push, merge, or deploy without explicit permission.
10. Do not disable failing tests or weaken quality checks to make a pipeline pass.
11. Update documentation when the architecture or development workflow changes.
12. Ensure the website works on desktop and mobile devices.

## Task Completion Report
- Summary of changes
- Files created or modified
- Architectural module affected
- Commands executed
- Test results
- Known limitations
- Recommended next steps

## Project Context

Before implementing user-facing features, consult the relevant project documentation:

- `docs/architecture.md`: System architecture and technical decisions.
- `docs/profile.md`: Approved public personal information and professional background.
- `docs/design.md`: Visual identity, design principles, and UI guidelines.
- `docs/product.md`: Product vision, target audiences, and functional requirements.

## Content Accuracy

- Never invent personal information, academic qualifications, professional experience, achievements, or project results.
- Use `docs/profile.md` as the source of truth for public-facing personal content.
- Do not use generic placeholder names, universities, or professional descriptions when verified information is available.
- Ask for clarification when required information is missing.
- Do not misrepresent the website owner as a web developer or software engineering student.

## Private Reference Materials

The `private/` directory may contain resumes and other personal reference materials.

- These materials are strictly for local reference.
- Never commit, publish, deploy, or expose files from this directory.
- Do not reproduce sensitive personal information in public documentation or website content.
- Extract only relevant professional information approved by the project owner.

## Design and Implementation

- Follow the approved product requirements and design guidelines.
- Avoid generic portfolio templates and unnecessary boilerplate.
- Prioritize a distinctive, professional, accessible, and responsive user experience.
- Keep implementation within the scope of the current GitHub Issue.
- Do not introduce unnecessary dependencies or architectural changes.

## Project Knowledge and Documentation

Before implementing any feature, consult the relevant project documentation:

- `docs/architecture.md` — Technical architecture and engineering constraints.
- `docs/profile.md` — Verified personal information and content restrictions.
- `docs/product.md` — Product requirements, priorities, and acceptance criteria.
- `docs/design.md` — Visual identity, interaction principles, and design decisions.
- `docs/design-references/` — Approved visual references and design exploration artifacts.

Follow the approved requirements while exercising independent judgment over unspecified implementation details.

Treat approved design principles as constraints, preferred starting points as recommendations, and exploratory concepts as optional alternatives.

Do not blindly reproduce prototype code.

Do not invent personal information, achievements, or research results.

Keep components modular, maintainable, accessible, and independently replaceable.

Ask for approval before making significant architectural changes, introducing major dependencies, or departing from approved product and design requirements.

Keep implementation scoped to the current GitHub Issue.

Run relevant tests and quality checks before reporting completion.

Report implementation decisions, test results, limitations, and unresolved issues.

Do not merge into main without approval.