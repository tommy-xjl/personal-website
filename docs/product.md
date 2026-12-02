# Product Requirements Document (PRD)

## 1. Document Scope & Separation of Concerns

This document defines the **product requirements** for the personal portfolio website: its vision, target audiences, objectives, information architecture, user journeys, prioritized functional and non-functional requirements, acceptance criteria, expansion strategy, and explicit boundaries.

To keep project documentation modular and maintainable:
- **Product Requirements (this document — `docs/product.md`):** Defines *what* the website must accomplish, *for whom*, and *at what priority level*.
- **Canonical Personal Content (`docs/profile.md`):** Serves as the single source of truth for verified personal, academic, professional, project, and research information.
- **Technical Architecture (`docs/architecture.md`):** Governs technology choices, build/release pipelines, testing infrastructure, and hosting.
- **Visual Design (`docs/design.md`):** Governs visual identity, aesthetic direction, typography, color systems, and UI design specifications.

This document intentionally excludes implementation details and visual design specifications.

---

## 2. Product Vision

Build a credible, clear, and durable personal portfolio website representing Jialiang Xie as an interdisciplinary **Computer Science and Physics undergraduate at the University of British Columbia (UBC)**, aspiring researcher, and engineer working across robotics, computational physics, quantum mechanics, physical AI, and engineering research.

Rather than functioning as a generic template or marketing showcase, the product prioritizes **clarity, intellectual honesty, and technical substance**:
- Presenting verified academic, engineering, and applied research work accurately, including honest framing of project maturity (e.g., prototype/v1 vs. production) and scientific caveats.
- Clearly distinguishing completed experience from research interests and future aspirations.
- Starting strong with a focused set of early projects while providing a clean structure that scales naturally over years of undergraduate research and engineering work.

---

## 3. Target Audiences

| Audience | Primary Goals When Visiting | Key Information Needed |
| --- | --- | --- |
| **Professors & Academic Mentors** | Evaluate academic preparation, intellectual curiosity, scientific rigor, and readiness for directed studies or mentorship. | Academic identity (UBC CS & Physics), relevant coursework, applied research highlights, honest caveats, and research interests. |
| **Research Laboratories (PIs, Postdocs, Graduate Students)** | Assess ability to contribute to computational, physical AI, or robotics research and reproduce/evaluate technical methods. | Methodology-focused project detail pages, computational/simulation tooling, scientific ML & robotics experience, and contact channels. |
| **Engineering Recruiters** | Rapidly screen qualifications, graduation timeline, internship experience, and core skills within 30–60 seconds. | Clear above-the-fold identity, Education (expected graduation), concise Experience timeline, Resume access, and scannable skills. |
| **Potential Employers & Hiring Managers** | Inspect engineering ownership, problem-solving depth, system trade-offs, and verified outcomes. | Independent project detail pages covering problem framing, technical approach, constraints, maturity status, and verified results. |
| **Collaborators (Peers, Student Teams, Technical Partners)** | Understand shared technical domains, hands-on engineering capabilities, and ways to connect. | Robotics, physical AI, and software project summaries, personal/technical interests, GitHub/LinkedIn links, and contact details. |

---

## 4. Product Objectives

1. **Accurate Interdisciplinary Positioning:** Immediately communicate the owner's identity as a Computer Science and Physics student, aspiring researcher, and engineer—never misrepresenting the owner as a web developer or software engineering student.
2. **Dual-Depth Reading Experience:** Support a fast 30–60 second overview on the homepage while allowing deeper technical inspection through dedicated, independent project detail pages.
3. **Factual Transparency & Trust:** Keep every claim anchored to `docs/profile.md`, explicitly separating verified experience from research interests/aspirations and clearly stating project maturity and validation caveats.
4. **Conventional & Accessible Navigation:** Provide predictable, keyboard-accessible, mobile-friendly navigation so academic and industry visitors never have to hunt for core information.
5. **Small-Portfolio Readiness & Long-Term Growth:** Look cohesive, intentional, and complete with a small initial number of projects (e.g., 2–4 projects) while supporting seamless expansion as new projects, publications, and articles are added.
6. **Zero-Backend Static Operation:** Deliver the entire experience as a static website without requiring a backend server, database, or user authentication.

---

## 5. Information Architecture (IA)

The site follows a conventional, shallow hierarchy optimized for predictability and fast orientation.

### Primary Navigation (P0)
- **Home** — Top-level overview and entry point
- **About / Background** — Academic identity, education, skills, and interests (anchor or dedicated section)
- **Experience** — Professional, applied research, and leadership/teaching timeline
- **Projects** — Overview of selected engineering and research projects linking to independent detail pages
- **Resume** — Direct access to an approved public resume/CV (when published) or clear status indicator
- **Contact** — Public-safe contact channels and external profiles
- **Theme Toggle** — Accessible Light / Dark Mode switch

### Homepage Structure (P0)
1. **Hero / Personal Introduction:** Full/preferred name, UBC CS & Physics academic identity, concise focus statement, and direct calls to action (e.g., Projects, Contact / Resume).
2. **Education Summary:** Institution, Combined Major in Computer Science and Physics, expected graduation, and relevant foundational coursework.
3. **Experience Summary:** Concise, scannable entries covering internship work, robotics teams, and teaching/leadership roles, with clear project maturity context.
4. **Selected Projects Overview:** Curated cards for key projects, each linking to an independent project detail page. Designed to feel balanced even with 2–4 featured projects.
5. **Research Interests & Personal Snapshot:** Clearly labeled section distinguishing academic/research interests (robotics, computational physics, quantum mechanics, physical AI, engineering research) and personal interests (skiing, soccer, outdoor exploration) from verified credentials.
6. **Contact & Public Links:** Public links (e.g., GitHub, LinkedIn) and confirmed public contact method.

### Independent Project Detail Pages (P0)
Each featured project has its own dedicated, shareable page containing:
- Project title, timeframe, role, and **current maturity/status** (e.g., `Workable v1`, `Prototype / Research Exploration`, `Competition System`)
- Problem / motivation and context
- Technical approach, methodology, and tools/domains involved
- Verified outcomes and explicit scientific/engineering caveats (e.g., simulation vs. experimental validation)
- External links where publicly available (e.g., repository or live demo, or clear note if private/unpublished)
- Clear navigation back to the Projects overview and adjacent projects

### Future IA Slots (P2 — Hidden Until Populated)
- **Publications** — Peer-reviewed papers, preprints, posters, or technical reports
- **Articles / Notes** — Technical write-ups and research reflections
- **Interactive Lab** — Physics simulations, robotics visualizations, and experimental demos

---

## 6. User Journeys

### Journey 1: Professor or Lab PI Evaluating Research Readiness
1. Arrives on the Homepage and immediately sees the **UBC Computer Science and Physics undergraduate** identity and core research domains.
2. Scans **Education** (relevant CS, math, and mechanics coursework) and **Experience** (applied physical AI / surrogate modeling / exploratory PINN work).
3. Clicks into an **Independent Project Detail Page** to examine technical depth, methodology, and honest discussion of limitations/validation caveats.
4. Reviews the **Research Interests** section to verify alignment with lab topics, then visits **Resume** or **Contact** to follow up.

### Journey 2: Engineering Recruiter Conducting a 60-Second Screen
1. Opens the Homepage from an application link or LinkedIn.
2. Confirms name, university, degree, and expected graduation date in the Hero and Education sections within seconds.
3. Scans Experience highlights and 1–2 project summaries for technical breadth across Python, C++, scientific computing, robotics, and systems tooling.
4. Uses the **Resume** link or **Contact** section to save credentials or reach out.

### Journey 3: Hiring Manager or Technical Collaborator Inspecting Engineering Depth
1. Navigates directly to **Projects** via the top navigation or Hero action.
2. Opens a project detail page (e.g., EduScheduler or Physical AI surrogate modeling / robotics work) to review problem constraints, architecture/algorithmic approach, and current project maturity.
3. Checks available public links (such as GitHub) or returns cleanly to inspect another project.
4. Uses **Contact** to initiate collaboration or interview outreach.

### Journey 4: Mobile Visitor Browsing on a Phone
1. Opens the website on a mobile viewport.
2. Reads the stacked Hero and summary sections without horizontal scrolling or clipped text.
3. Opens the responsive mobile navigation menu to jump to Projects or Contact, or switches between **Light Mode** and **Dark Mode** for reading comfort.

---

## 7. Functional Requirements

> **Priority Policy:** Only **P0 — Core MVP** requirements are mandatory for the initial release. **P1** and **P2** features are optional enhancements and must never block P0 delivery or compromise core usability.

### P0 — Core MVP (Mandatory for Initial Release)

| ID | Feature | Requirement Description |
| --- | --- | --- |
| `P0-1` | **Homepage** | Provide a cohesive single-page overview introducing the owner and surfacing Education, Experience, Selected Projects, Interests, and Contact. |
| `P0-2` | **Personal Introduction** | Present verified identity, UBC Computer Science & Physics background, and interdisciplinary focus in alignment with `docs/profile.md`. |
| `P0-3` | **Conventional & Accessible Navigation** | Provide a persistent, clear top-level navigation bar with desktop links and a responsive mobile menu; support keyboard navigation and clear active/section wayfinding. |
| `P0-4` | **Education Section** | Display degree, institution, location, expected graduation, and relevant coursework. |
| `P0-5` | **Experience Section** | Present verified professional, applied research, robotics, and teaching/leadership roles with dates, scope, and honest maturity framing. |
| `P0-6` | **Projects Overview** | Display featured projects with concise summaries, domains/tools, maturity badges, and links to detail pages; layout must remain visually balanced with a small project count (2–4 items). |
| `P0-7` | **Independent Project Detail Pages** | Provide a dedicated, shareable route/page for each project containing structured problem, approach, maturity status, verified outcomes/caveats, and clear back/next navigation. |
| `P0-8` | **Contact Section** | Provide public-safe contact links (e.g., GitHub, LinkedIn, and confirmed public email if approved) without requiring a backend form handler. |
| `P0-9` | **Resume Access** | Provide a dedicated Resume/CV entry point linking to a confirmed, public-safe resume asset (or an explicit "available upon request / coming soon" state until approved; never expose `private/` files). |
| `P0-10` | **Responsive Layouts** | Ensure every page and section adapts cleanly across mobile, tablet, and desktop viewports with no horizontal overflow or overlapping elements. |
| `P0-11` | **Light / Dark Mode** | Support both Light and Dark themes with an accessible user toggle, respect for system preference on first visit, persistence across visits, and full legibility in both modes. |

### P1 — Experience Enhancements (Post-MVP, Optional)

| ID | Feature | Requirement Description |
| --- | --- | --- |
| `P1-1` | **Switchable Immersive Hero Scenes** | Allow visitors to switch between curated thematic Hero scene presets (e.g., computational physics, robotics, quantum-inspired motifs) without obscuring identity or primary actions. |
| `P1-2` | **Google-Inspired Scroll Storytelling** | Introduce progressive, scroll-paced narrative reveals for key sections or project highlights while preserving instant readability and keyboard access. |
| `P1-3` | **Subtle Scientific Backgrounds** | Add restrained, theme-aware scientific/geometric background visuals (e.g., field lines, grid/lattice motifs) that remain non-distracting behind foreground text. |
| `P1-4` | **Refined Micro-Interactions** | Enhance hover, focus, and state transitions on cards, navigation controls, and theme switches while keeping interactions responsive and unobtrusive. |
| `P1-5` | **Project Opening Transitions** | Provide smooth visual transitions when navigating from a project card on the overview to its independent project detail page. |

### P2 — Future Expansion (Long-Term, Optional)

| ID | Feature | Requirement Description |
| --- | --- | --- |
| `P2-1` | **Interactive Physics Simulations** | Embed lightweight, browser-based interactive physics or numerical method demonstrations (including Concept C's **Double Pendulum phase-space explorer** and **Vector Field / Streamline playground**, plus wave propagation or surrogate comparisons). Not part of the MVP or Hero Issue. |
| `P2-2` | **Robotics Visualizations** | Provide interactive 2D/3D kinematics, path-planning, or control-loop visualizations showcasing robotics concepts. |
| `P2-3` | **Research Publications** | Add a dedicated Publications section or page with citation metadata, abstracts, co-authors, and links to papers/preprints once published. |
| `P2-4` | **Technical Articles** | Add a long-form writing/notes section for engineering postmortems, research summaries, and technical explanations. |
| `P2-5` | **Experimental Interactive Experiences** | Reserve space for experimental web-based scientific or Physical AI sandboxes that showcase exploratory research ideas. |

---

## 8. Non-Functional Requirements

1. **Accessibility:**
   - Full keyboard operability (`Tab`, `Enter`, `Escape` for mobile menus/controls) with visible focus indicators.
   - Semantic document structure (landmark regions, single `h1` per view, logical heading hierarchy, descriptive link/button labels).
   - Accessible color contrast in both Light Mode and Dark Mode.
   - Respect user `prefers-reduced-motion` settings for all animations, scroll effects, and P1/P2 visual transitions.
2. **Static-First Compatibility:**
   - All P0, P1, and P2 features must operate as a static client-side site with **no backend server, database, or authentication**.
3. **Performance & Responsiveness:**
   - Fast initial page load and snappy route transitions across desktop and mobile connections.
   - Optional P1/P2 visual or interactive modules must not degrade initial load performance or block access to P0 content.
4. **Content Integrity & Privacy:**
   - All public copy must strictly match `docs/profile.md`.
   - Zero exposure of unconfirmed private contact details, residential addresses, confidential client/hardware names, or files inside `private/`.
5. **Scalability & Maintainability:**
   - Adding a new project, publication, or article must require adding structured content rather than redesigning page layouts.
   - Navigation and homepage layouts must remain uncluttered whether hosting 2 projects or 15+ projects.
6. **Linkability & Resilience:**
   - Independent project detail pages must have stable, shareable URLs and graceful fallback handling for unknown routes.

---

## 9. Acceptance Criteria

> **Current Implementation Status (GitHub Issue #1 on `feature/hero-section`):** The **Homepage Hero Section** (`P0-2`) and **Floating Transparent Header Navigation** (`P0-3`, responsive across desktop and mobile via `P0-10`) are implemented as the initial baseline with placeholder `#projects`, `#about`, and `#contact` sections. All remaining P0 items (complete Education/Experience content, Projects overview cards, independent `ProjectDetailPage` routes, Resume access, interactive Light/Dark Mode toggle), P1 enhancements, and P2 expansions remain planned for subsequent issues.

### P0 — Core MVP Acceptance Criteria
The Core MVP is complete when all of the following are verified:
- [ ] **Accurate Identity:** Homepage and metadata accurately represent the owner as a UBC Computer Science and Physics undergraduate, aspiring researcher, and engineer, with no misrepresentation as a web developer or software engineering student.
- [ ] **Content Compliance:** All displayed biographical, academic, internship, project, and interest details align with `docs/profile.md`, clearly separate verified experience from aspirations, and expose zero private or unapproved confidential data.
- [ ] **Complete P0 Sections:** Homepage includes Hero/Introduction, Education, Experience, Projects overview, Research & Personal Interests, and Contact/Resume access.
- [ ] **Independent Project Pages:** Clicking any project opens a dedicated project detail page at its own URL with problem context, technical approach, maturity status, verified outcomes/caveats, and working navigation back to Projects/Home.
- [ ] **Navigation & Mobile Usability:** All navigation links and anchor targets work accurately on desktop and mobile viewports; mobile navigation opens, closes, and navigates cleanly via touch and keyboard.
- [ ] **Responsive Integrity:** Pages render cleanly across standard mobile, tablet, and desktop widths with no horizontal scrolling, clipped content, or unreadable text.
- [ ] **Light / Dark Mode:** Visitors can toggle between Light Mode and Dark Mode; the selected preference persists across reloads, and all text, cards, and interactive controls remain legible in both modes.
- [ ] **Zero-Backend Operation:** Every user journey completes without any backend server, database, or login flow.

### P1 / P2 Guardrails
- [ ] Any P1 or P2 feature added later can be disabled or degraded cleanly under reduced-motion settings without breaking navigation or content visibility.
- [ ] Absence of P1 or P2 features never prevents P0 acceptance.

---

## 10. Future Expansion Strategy

1. **Phase 1 — Lean MVP Launch (P0):**
   - Launch with the initial verified project set (e.g., Physical AI / Neural Surrogate v1 work, EduScheduler v1, FRC Robotics, and Autonomous Mobile Robot prototype), prioritizing depth on independent project detail pages over quantity.
2. **Phase 2 — Narrative & Visual Polish (P1):**
   - Layer in switchable Hero scenes, subtle scientific backgrounds, scroll storytelling, micro-interactions, and project transitions incrementally once P0 content and usability are validated.
3. **Phase 3 — Academic & Interactive Growth (P2):**
   - Unhide **Publications** and **Technical Articles** navigation slots only when real, verified entries exist.
   - Introduce **Interactive Physics Simulations** (such as the Concept C **Double Pendulum phase-space explorer** and **Vector Field / Streamline playground**), **Robotics Visualizations**, and **Experimental Experiences** as self-contained modules attached to relevant projects or an Interactive Lab section so core site speed and maintainability stay intact.

---

## 11. Out-of-Scope Features

The following capabilities are explicitly out of scope:
- Backend application servers, custom server APIs, or server-side contact form processing
- Databases, dynamic/headless CMS backends, or administrative dashboards
- User accounts, login flows, role-based access control, or authentication
- Visitor comments, user-generated content, or social networking feeds
- E-commerce, subscriptions, or monetization features
- Treating any P1 (experience enhancement) or P2 (future expansion) feature as a required MVP deliverable
- Specifying frontend frameworks, build tooling, CSS methodologies, color palettes, or typography tokens (covered separately in `docs/architecture.md` and `docs/design.md`)
