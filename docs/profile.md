# Public Profile & Canonical Content Reference

> **Purpose:** This document is the canonical, public-safe source of truth for all personal, academic, professional, project, and research content displayed on the portfolio website.  
> **Usage Guidelines:**
> - **Positioning Rule:** Present the website owner accurately as a **Computer Science and Physics undergraduate at the University of British Columbia (UBC)** with interests in robotics, computational physics, quantum mechanics, physical AI, and engineering research. Do **not** misrepresent the owner as a web developer or software engineering student.
> - **Accuracy Rule:** Only publish verified facts documented here. Do not invent achievements, exaggerate outcomes, or remove scientific caveats.
> - **Privacy & Confidentiality Rule:** Do not include private contact details, residential addresses, phone numbers, unapproved confidential company/client names, or copies of private resume PDFs. Items marked `[Requires Confirmation]` must be confirmed by the owner before public display.

---

## 1. Identity & Summary

- **Full Name:** Jialiang Xie
- **Public Display Name:** Jialiang Xie
- **Preferred Name:** Tommy Xie (`Jialiang (Tommy) Xie`)
- **Location:** Vancouver, BC, Canada
- **Academic Identity:** Undergraduate student pursuing a Bachelor of Science (Combined Major in Computer Science and Physics) at the University of British Columbia (UBC)

### Short Public Bio (Verified)
Jialiang Xie is a Computer Science and Physics undergraduate at the University of British Columbia (UBC). His background spans physics-informed machine learning and neural surrogate modeling during an Algorithm Engineering internship in Physical AI, competition and prototype robotics engineering, and full-stack technical tooling. His academic and engineering interests center on robotics, computational physics, quantum mechanics, physical AI, and engineering research.

---

## 2. Education

### The University of British Columbia (UBC) — Vancouver, BC, Canada
- **Degree:** Bachelor of Science (B.Sc.), Combined Major in Computer Science and Physics
- **Expected Graduation:** May 2029
- **Relevant Coursework:**
  - Models of Computation (`CPSC 121`)
  - Software Construction (`CPSC 210`)
  - Computation, Programs and Programming (`CPSC 110`)
  - Differential & Integral Calculus
  - Multivariable Calculus
  - Linear Algebra
  - Intermediate Mechanics
- **Academic Honors / GPA:** `[Requires Confirmation]` *(not listed in reference materials)*

---

## 3. Professional Experience

### Beijing Smartbooks Technology Co., Ltd. — Beijing, China
- **Role:** Algorithm Engineering Intern — Agent & Physical AI Department
- **Dates:** May 2026 – Aug 2026
- **Project Maturity:** Prototype / v1 in progress — a v1 version of the core project is nearing a solid workable engineering project, while other components are still early-stage and not yet turned into standalone workable projects. Website copy should describe these honestly as prototype/v1 internship work rather than finished production systems.
- **Verified Responsibilities & Technical Work (Public-Safe):**
  - **Deep Neural Surrogate Modeling:** Engineered condition-aware neural surrogate models (`PnetSIREN`) trained on 3,880+ finite element analysis (FEA) aerodynamic simulation cases across Mach numbers `0.2–0.8` and angles of attack `0°–18°`, enabling rapid 3D inference for von Mises stress and displacement fields.
  - **Asymmetric Penalty & Loss Engineering:** Formulated custom adaptive weighted loss and asymmetric penalty functions targeting under-predictions in high-gradient stress zones, improving validation $R^2$ from negative baselines to `>0.70` (`MSE < 0.03`) and critical high-stress region prediction accuracy from `31%` to `84%`.
  - **Geometric Deep Learning & Shape Optimization:** Independently explored and reproduced a 3D Geodesic Convolutional Neural Network (GCNN) pipeline (based on Baque et al.) adapted to MIT DeCoDE Lab's BlendedNet dataset, using poly-cube surface mapping and Mixture-of-Gaussian filters. Applied Projected Gradient Descent (PGD) across 21 PCA latent modes (`93%` variance explained) and direct vertex deformation with Laplacian smoothing ($R^2 = 0.60$ on 1,983 test cases). Observed unrealistic geometry deformation when optimization moved beyond the training distribution and tested training-data-informed constraints to obtain plausible lower-drag geometries (*scientific caveat: shape optimization results were not independently CFD-validated*).
  - **Exploratory PINN Multiphysics Inversion:** Built and tested a preliminary 2D Navier–Stokes and thermal energy Physics-Informed Neural Network (PINN) inversion workflow for composite curing autoclaves, coupling two-stage Adam and L-BFGS optimization with automatic differentiation residuals to reconstruct velocity and temperature fields from sparse sensor observations (`6.52%` LOOCV test error).
  - **Interactive 3D WebGL Visualization:** Developed a zero-dependency browser-based CFD visualization platform for industrial gas turbine CAD models (~20 MB) using WebGL and `occt-import-js`, implementing real-time dynamic cross-section slicing, interactive streamline rendering, and cavity contour extraction.
  - **International Technical Briefing:** Selected as primary presenter to deliver an English technical briefing on Prognostics and Health Management (PHM) and digital twin frameworks to international aerospace engineering stakeholders, synthesizing multi-tier architectures spanning predictive maintenance, sensor telemetry, and turbofan simulation case studies.

> **Confidentiality Note:** Specific external partner and industrial hardware names from the internship have been generalized above pending owner confirmation for public disclosure.

---

## 4. Research Experience

- **Current Status:** Applied and exploratory research experience conducted in an industry R&D setting (no formal university lab appointments or peer-reviewed publications currently listed).
- **UBC Lab Affiliations / Publications:** `[Requires Confirmation]`

### Applied & Exploratory Research Highlights (Beijing Smartbooks Technology Co., Ltd., May 2026 – Aug 2026)
- **Geometric Deep Learning for Aerodynamic Shape Optimization:** Reproduced Baque et al.'s Geodesic Convolutional Shape Optimization pipeline on MIT DeCoDE Lab's BlendedNet dataset; investigated out-of-distribution geometry deformation under gradient-based optimization and tested training-data-informed constraints (not independently CFD-validated).
- **Physics-Based Surrogate Modeling:** Investigated `PnetSIREN` neural surrogate architectures and adaptive asymmetric loss formulations for 3D high-gradient stress and displacement fields across 3,880+ FEA cases.
- **Exploratory Inverse PINN Modeling:** Prototyped and evaluated a preliminary 2D Navier–Stokes and thermal energy PINN workflow to reconstruct physical fields from sparse sensor measurements.

---

## 5. Engineering & Technical Projects

### EduScheduler — Full-Stack Scheduling Engine & Desktop Application
- **Dates:** Aug 2025 – Sep 2026 `[Requires Confirmation]` *(verify exact start/end dates)*
- **Tech Stack:** Next.js 16 (App Router, Server Actions), React 19, TypeScript, Prisma ORM, SQLite (`better-sqlite3`), Tailwind CSS v4, FullCalendar, SheetJS, `@yao-pkg/pkg` *(one CV variant also mentions Python and authentication/role-based access control — `[Requires Confirmation]`)*
- **Verified Engineering Highlights:**
  - Architected a relational data model with 8 interconnected schemas (teachers, students, courses, time preferences, recurring patterns, schedules, and shadow tasks).
  - Implemented a multi-constraint heuristic scheduling algorithm over 30-minute interval windows (`08:00–20:30`), resolving hard and soft constraints (instructor/student time overlaps, 48-hour minimum course intervals, daily/weekly load limits, and immutable slot locks) through a two-tier in-memory pre-check and database validation pipeline.
  - Built an interactive calendar interface with FullCalendar drag-and-drop editing, real-time collision detection, and automated multi-sheet Excel export via SheetJS.
  - Engineered an automated 9-step standalone packaging pipeline using `@yao-pkg/pkg` to embed the Node.js runtime and SQLite database into a zero-dependency Windows executable (`.exe`).
- **Current Status:** Workable v1 completed locally; not yet published on GitHub (planned for further refinement and industrialization prior to public release).
- **Public Repository / Demo Link:** Not yet public (to be added once published on GitHub).

### Autonomous Mobile Robot Prototype (Shenzhen innoX Academy Robot Winter Camp)
- **Dates:** Jan 2024
- **Tech Stack:** Introductory ROS (Robot Operating System), Computer Vision
- **Verified Engineering Highlights:**
  - Self-studied introductory ROS and computer-vision target recognition pipelines during an intensive robotics camp.
  - Led a 4-member student team to design, integrate, and demonstrate a functional autonomous mobile robot prototype within 4 days under a 16-hour daily development cycle.

### FRC Competition Robot Control & Autonomous Vision (FRC Team 5449)
- **Dates:** Sep 2022 – Jun 2024
- **Tech Stack:** Java, PID Control, Computer Vision
- **Verified Engineering Highlights:**
  - Developed Java-based drivetrain control (including PID-based motion/position control), concurrent robot-control flows for drivetrain and gimbal/mechanisms, and vision-assisted autonomous routines.
  - Integrated computer-vision target recognition into autonomous operation, reducing robot localization and target-positioning time by approximately `20%`.
  - Collaborated across mechanical, electrical, and programming subteams to diagnose hardware-software interactions and refine control strategies.

### Mars UAV Student Prototype (RDFZ Aerospace Club)
- **Dates:** Sep 2022 – Jun 2024
- **Verified Engineering Highlights:**
  - Led a multidisciplinary student engineering squad designing and prototyping a Mars UAV vehicle within the student space-tech prototyping lab.

---

## 6. Leadership, Teaching & Extracurricular Experience

- **Teaching Assistant & Curriculum Developer — Future Space Science & Technology Course, RDFZ** *(Beijing, China | Feb 2024 – Jun 2024)*
  - Authored a 150-slide aerospace engineering curriculum and delivered 10+ hours of instruction on orbital mechanics and spacecraft subsystems to 13 students.
  - Supervised laboratory sessions covering cleanroom procedures, CAD structural modeling, and flight-control software programming.
- **President & Space-Tech Lab Lead — Aerospace Club, High School Affiliated to Renmin University of China (RDFZ)** *(Beijing, China | Sep 2022 – Jun 2024)* `[Requires Confirmation: one CV variant lists "Founder & President"]`
  - Directed a 17-member executive board overseeing 190+ club members (recruited 70+ new members).
  - Secured school approval and funding to establish an on-campus space-tech prototyping laboratory and led the Mars UAV student prototyping squad.
- **Programmer & Outreach Member — FIRST Robotics Competition (FRC) Team 5449** *(Beijing, China | Sep 2022 – Jun 2024)*
  - Contributed robot control and autonomous vision software; delivered technical outreach pitches that helped secure ¥40,000 in corporate and organizational team sponsorships `[Requires Confirmation: confirm public display of sponsorship figure]`.
- **Trainee & Prototype Team Lead — Shenzhen innoX Academy Robot Winter Camp** *(Shenzhen, China | Jan 2024)*
  - Selected into a competitive robotics winter camp (`10%` acceptance rate) and led a 4-person prototype team.

---

## 7. Technical Skills

- **Programming Languages:** Python, C++, C, Java, TypeScript, JavaScript, SQL, HTML5/CSS3, Bash
- **Scientific Computing & Physical AI:** PyTorch, NumPy, SciPy, Pandas, Matplotlib, Physics-Informed Neural Networks (PINNs), SIREN (Sinusoidal Representation Networks), Geodesic CNNs (GCNN), Numerical Methods, Optimization, Physics-Based Modeling, FEA simulation workflows, OpenVSP
- **Robotics & Autonomy:** ROS (introductory / project-based), PID Control, Computer Vision, Sensor-Based Control, Autonomous Robotics
- **Systems, Visualization & Tooling:** Linux/Unix, Git, Docker, CMake, WebGL (`occt-import-js`), REST APIs, Next.js 16, React 19, Tailwind CSS v4, Prisma ORM, SQLite, LaTeX

---

## 8. Verified Achievements & Recognition

- **2023 FIRST Robotics Competition (FRC) China Playoffs:** 2nd Prize & Autonomous Award (Team Awards, FRC Team 5449)
- **Shenzhen innoX Academy Robot Winter Camp (Jan 2024):** Selected trainee & prototype team lead (`10%` acceptance rate)

---

## 9. Research Interests & Future Aspirations

> **Distinction Note:** The items below represent academic interests and future goals rather than completed credentials or formal research appointments.

- **Core Academic & Research Interests:**
  - Robotics and autonomous systems
  - Computational physics and scientific computing
  - Quantum mechanics
  - Physical AI (physics-informed machine learning, neural surrogate modeling, geometric deep learning)
  - Engineering research, control systems, and engineering optimization
- **Additional Technical Interests:** Spacecraft systems, computer vision
- **Future Aspirations:** Contributing to undergraduate research in scientific machine learning, computational physics, and physical AI, with a longer-term focus on robotics and autonomous systems.

---

## 10. Personal Interests

- Skiing
- Soccer
- Outdoor exploration

---

## 11. Public Links & Contact

- **GitHub:** `https://github.com/tommy-xjl`
- **LinkedIn:** `https://linkedin.com/in/jialiang-xie-b3b8a0389`
- **Public Contact Email:** `[Requires Confirmation]` *(private/student email omitted from public repository until confirmed)*
- **Resume / CV Download:** `[Requires Confirmation]` *(never copy or expose files from `private/`)*

---

## 12. Items Requiring Owner Confirmation

1. **Public Contact Email:** Confirm which email address (if any) should be published on the website, or whether contact should be limited to GitHub and LinkedIn.
2. **Internship Confidentiality & Metrics:** Confirm whether external client/stakeholder names, specific industrial hardware names, and quantitative internship metrics from Beijing Smartbooks Technology Co., Ltd. may be named publicly or should remain generalized.
3. **UBC Academic Details:** Confirm whether any UBC research lab affiliations, current university projects, publications, GPA, or academic awards should be added.
4. **EduScheduler Consistency:** Confirm exact project timeline (`Aug 2025 – Sep 2026`) and whether Python or authentication/RBAC should be included in its public description (status confirmed as local workable v1, not yet on GitHub).
5. **RDFZ Aerospace Club Title:** Confirm whether the preferred public title is `President & Space-Tech Lab Lead` or `Founder & President`.
6. **Sponsorship Figure:** Confirm whether the FRC Team 5449 sponsorship amount (`¥40,000`) should be displayed publicly.
7. **Visual Assets & Additional Links:** Confirm headshot/avatar image (if desired) and any additional public profiles (e.g., Google Scholar, X, custom domain).
