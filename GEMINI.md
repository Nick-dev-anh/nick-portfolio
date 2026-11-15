# Project Rules & Specification: Nick's Engineering Portfolio

## 1. Project Overview & Persona
- **Name / Brand:** Nick (`@Nick-dev-anh`)
- **Headline / Title:** AI Engineer • Computer Vision Engineer • Backend Engineer (.NET / Python) • Intelligent Automation Specialist
- **Core Focus:** Building production-grade AI systems, real-time computer vision pipelines, high-throughput automation engines, and resilient backend architectures.
- **Tone:** Technical, confident, pragmatic, and transparent (no fluff, clear explanations of how systems work under the hood).
- **Profiles:**
  - GitHub: [github.com/Nick-dev-anh](https://github.com/Nick-dev-anh)
  - LinkedIn: [linkedin.com/in/nick-dev-anh](https://www.linkedin.com/in/nick-dev-anh)

---

## 2. Tech Stack & Environment
- **Runtime & Package Manager:** Node.js v24.x, npm v11.x
- **Framework:** Next.js 15 (React 19, App Router)
- **Styling:** Tailwind CSS (Dark OLED Mode + Industrial Silver & Obsidian Slate Light Mode)
- **Icons:** `lucide-react`
- **Animations & Visualizers:**
  - Framer Motion (`framer-motion` v12.x) for initial preloader exit, viewport scroll reveals & staggered fades.
  - Interactive GPU-accelerated 3D Card Tilt with mouse-tracking radial glare (`CardTilt.tsx`).
  - High-performance HTML5 Canvas / WebGL 3D point cloud & parametric SVG curves.
- **Internationalization:** Context-based EN / FA bilingual engine with authentic Persian technical loanwords & standard typography (ZWNJ half-spaces, Persian punctuation).
- **Version Control & Checkpointing:** Git tagged checkpoints (`v1.0-stable`, `backup-v1-stable`, `v2.0-dynamic-visualizers`, `v3.0-home-page-animations`) + physical directory mirror (`../backup_v1_stable`).

---

## 3. Visual Identity & Design System
### Dual-Theme Palette:
1. **Dark Mode (OLED Obsidian & Lime):**
   - Background: Deep Obsidian `#05070A`
   - Surfaces: `#0B0F17` / `#0E1420`
   - Borders: `#1E293B`
   - Accent: Electric Neon Lime `#39FF14` / `#16E064`
2. **Light Mode (Titanium Silver & Obsidian Slate):**
   - Background: Cool Metallic Silver Slate `#A8B5C4` (Zero Glare, Matte Steel)
   - Surfaces: Brushed Aluminum `#C4CFDA` with Graphite Borders `#64748B`
   - Anchors & Cards: Deep Obsidian Black `#05070A` / `bg-slate-950` with crisp white typography and neon lime accents
   - Purity Rule: Zero pure `bg-white` or washed-out backgrounds to maintain industrial tactical contrast.

---

## 4. Key Sections & Functional Deliverables
1. **Opening Animated Preloader & Meteorite Ascension (`Preloader.tsx`):**
   - High-tech initial loading screen showing Nick's cyber avatar in an obsidian card.
   - Nick's miniature monogram logo (`NickLogo`) orbits dynamically along the rectangular perimeter of the avatar container with a glowing neon trail.
   - Precision numeric counter (0% -> 100%), laser progress bar, and cycling system telemetry lines.
   - Snappy ~1.8s duration with instant skip on click or `Esc` key press.
   - **Pre-Ascension Navbar Reveal & Meteorite Ascension System:**
     - Upon reaching 100% progress (or on skip), `onAscend?: () => void` callback fires at $t = 0\text{ms}$ of ascension.
     - The command Navbar (`Navbar.tsx`) slides down and fades in at `z-[59]` (`y: -16px -> 0px`, `opacity: 0 -> 1`), revealing itself before the meteorite arrives so the incoming projectile has a visible destination.
     - The `#navbar-logo-target` slot displays an active **pulsing magnetic docking reticle** (neon radar circle + tactical HUD corner ticks) framing the $36\times36\text{px}$ slot.
     - The Nick monogram converts into an incandescent celestial meteorite head that launches from the card perimeter toward the top command Navbar. It features a tapered teardrop plasma flame cone (38px -> 2px), glowing aerodynamic bow shock wave, and trailing stardust ember wake (flaking particles).
     - **Closed-Loop Dynamic Target Homing:** In `Preloader.tsx`, the flight loop continuously queries live coordinates of `#navbar-logo-target` on each animation frame, mathematically guaranteeing 0.00px deviation at docking impact ($p = 1.0$) and eliminating any offset from ongoing Navbar CSS entrance transitions.
     - Upon arrival at `#navbar-logo-target` ($t = 1150\text{ms}$), the flying logo seamlessly hands off to the stationary Navbar `NickLogo`, the Preloader unmounts, a kinetic **neon shockwave ripple** bursts outward across the Navbar, and the Hero section cascades into place.
2. **Command Header (Navbar):**
   - Brand monogram (`Nick.dev`), compact bilingual language toggle (`FA` / `ENG` with fixed-width container guaranteeing 0px CLS), dark/light mode toggle, social links.
   - Supports 3 transition states: `isPreloading`, `isDocking` (with pulsing magnetic reticle at `z-[59]`), and `isDocked` (with kinetic shockwave impact).
3. **Open Spatial Hero Section (`Hero.tsx`):**
   - Borderless, unboxed plain screen layout maximizing visibility of the full-viewport HTML5 interactive neural canvas.
   - Zero opaque cards blocking pointer events or neural synapses: mouse movement dynamically ignites laser synapses across the entire viewport.
   - Asymmetric Command Composition:
     - Left column: Tactical discipline badge (`@Nick-dev-anh`), bold headline (`Hi, I'm Nick.`), engineering domains, narrative bio, and glassmorphic quick-action bar (`[Explore Featured Systems →]`, 1-Click Copy Email with instant toast, GitHub, LinkedIn).
     - Right column: **Holographic Neural Core with Orbiting Telemetry Nodes (Option C):**
       - Central incandescent neural core / cyber focal point with precision laser-scan sweeps and HUD corner brackets (eliminating redundant duplicate active badges).
       - Floating 3D perspective orbit telemetry nodes representing Nick's core engineering domains:
         1. `Real-time CV: 120 FPS` (Object Detection & Spatial Tracking)
         2. `Backend & Automation: <15ms Latency SLA` (Resilient Event Queues)
         3. `Production AI: 99.4% ROC-AUC` (High-Precision Decision Engines)
       - Interactive 3D parallax tilt & hover micro-interactions.
   - Smooth entrance cascade synchronized with the meteorite docking impact.
4. **Live High-Throughput Engineering Stats Ticker (`LiveStatsTicker.tsx`):**
   - Sleek, glowing telemetry strip bridging the Hero and Featured Projects sections.
   - Real-time animated counter dynamics:
     - `120 FPS` Computer Vision Throughput
     - `<15ms` Inference Latency SLA
     - `50k+ QPS` Resilient Distributed Event Handling
     - `99.4%` Fraud Detection Precision
   - Visual telemetry with pulsing laser accents and authentic technical badges.
5. **Technical AI & Computer Vision Imagery & Dynamic Visuals:**
   - Dedicated production-grade visual assets representing Nick's cause: real-time YOLO object detection bounding boxes, neural tensor architectures, and LiDAR/point cloud streams.
6. **Featured Projects Showcase:**
   - Staggered scroll-driven entrance reveals.
   - 3D perspective card tilt on hover.
   - Direct links to dedicated interactive simulator pages (`/demo/[id]`).
7. **Interactive 3D & Dynamic Visualizers Showcase:**
   - **FraudGuard AI Dynamic ROC Curve (`RocCurveVisualizer.tsx`):**
     - Interactive decision threshold ($\tau$) slider connected to real-time animated ROC curve marker.
   - **Customer Persona 3D Clustering Point Cloud (`ClusterVisualizer3D.tsx`):**
     - Interactive 3D Canvas showing customer points in 3D PCA space ($PC_1, PC_2, PC_3$) with 360° orbit rotation.
   - **Semantic Recommender Vector Compass (`SemanticRadarVisualizer.tsx`):**
     - Multi-dimensional cosine similarity radar mapping query vectors against TED talk embeddings with live waveform feedback.
8. **Interactive Architecture Modals (`ArchModal.tsx`):**
   - Deep-dive into data pipelines, algorithmic trade-offs, and GitHub source links.
9. **Technical Arsenal & Skills Matrix:**
   - Grouped into 4 core engineering domains with 3D tilt category cards and highlight badges.
10. **About Me / CS Philosophy:**
   - Clean, senior engineer first-person narrative with scroll-triggered principle reveals.
11. **Contact & Direct Channels (`ContactForm.tsx`):**
   - 1-Click email copy with instant floating toast feedback.
   - **Tactical Email Dispatcher Popover:** Interactive `[↗]` trigger button opening an OLED obsidian popover with direct webmail links (Gmail Web compose, Outlook Web compose, and default OS `mailto:`), guaranteeing 100% reliable dispatch regardless of whether a desktop mail client is configured in the OS.
   - GitHub & LinkedIn direct integration cards with 3D tilt perspective.
   - Grounded live status indicator (Worldwide Remote, < 24h response guarantee).
12. **Obsidian Footer:**
   - Grounded terminal design with copyright and back-to-top button.
13. **Interactive Neural Tensor Graph Background (`NeuralBackground.tsx`):**
   - High-performance HTML5 Canvas background rendering an interactive constellation of AI tensor nodes and synaptic connections.
   - Omnipresent across both Opening Preloader and Main Site: Shares persistent particle simulation coordinates so unmounting the preloader causes zero jump or flicker.
   - Cursor proximity tracking: Moving the mouse dynamically draws laser-thin neon lime neural synapses between nearby nodes.
   - Dual-theme adaptive: Neon lime & emerald filaments in Dark Mode (and forced dark in Preloader); tactical graphite & slate in Light Mode.
   - Zero battery drain: Auto-pauses RAF when tab is hidden or window is scrolled away; honors `prefers-reduced-motion`.

---

## 5. Folder & Architecture Structure
```
hamid's website/
├── public/
│   └── assets/              # Avatar, banners, project screenshots/icons
├── src/
│   ├── app/
│   │   ├── demo/
│   │   │   └── [id]/
│   │   │       └── page.tsx # Interactive simulator & demo page
│   │   ├── layout.tsx       # Root layout, fonts, metadata
│   │   ├── page.tsx         # Main portfolio single-page application
│   │   └── globals.css      # CSS variables, dual-theme scrollbars, keyframes
│   ├── components/
│   │   ├── Preloader.tsx    # Opening animated loading sequence
│   │   ├── Navbar.tsx       # Obsidian top navigation bar
│   │   ├── Hero.tsx         # Bento hero grid with avatar & live status
│   │   ├── ProjectCard.tsx  # Project cards with metrics & demo links
│   │   ├── DemoView.tsx     # Full simulator view with real-time controls
│   │   ├── ArchModal.tsx    # Interactive architecture modal
│   │   ├── visualizers/     # Dynamic 3D & Math Visualizers
│   │   │   ├── ClusterVisualizer3D.tsx   # 3D interactive PCA point cloud
│   │   │   ├── RocCurveVisualizer.tsx     # Dynamic ROC & threshold curve
│   │   │   └── SemanticRadarVisualizer.tsx# Cosine similarity vector radar
│   │   ├── animation/       # Dynamic Animation Wrappers
│   │   │   ├── CardTilt.tsx # 3D perspective magnetic tilt & radial glare
│   │   │   └── Reveal.tsx   # Viewport scroll-driven staggered reveal
│   │   ├── SkillsMatrix.tsx # Categorized skill badges
│   │   ├── AboutSection.tsx # Bio & engineering philosophy
│   │   ├── ContactForm.tsx  # Direct channels & 1-click email
│   │   └── Footer.tsx       # Obsidian footer bar
│   ├── context/
│   │   ├── LanguageContext.tsx # Bilingual state (EN/FA)
│   │   └── ThemeContext.tsx    # Dual-theme state (Dark/Light)
│   ├── data/
│   │   ├── projects.ts      # Project definitions & pipelines
│   │   ├── skills.ts        # Technical skill catalog
│   │   ├── profile.ts       # Social links & profile constants
│   │   └── translations.ts  # Full bilingual translation dictionary
│   └── types/
│       └── index.ts         # TypeScript interfaces
├── GEMINI.md                # Project guidelines & protocol
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 6. Coding Conventions & Quality Standards
- Strict TypeScript: Zero `any` types; exhaustive interfaces for animation, preloader, and visualizer props.
- 60fps Native Performance: Hardware-accelerated CSS transforms (`translate3d`, `rotateX`, `rotateY`, `opacity`) without layout re-flows.
- Mobile Touch Safety: Auto-disables mouse tilt on touch devices via `@media (hover: hover)`.
- Accessibility: Strictly honors `prefers-reduced-motion: reduce`.

---

## 7. Multi Sub-Agent Operating Protocol
All future features, reviews, and audits must leverage the specialized multi sub-agent team:
1. **Lead Orchestrator (Main Agent):** High-level task planning, cross-agent coordination, final integration testing, version control, and dual-mirror backups.
2. **`ui_ux_specialist`:** Audits and implements UI/UX micro-interactions, responsive styling, Canvas/Framer animations, and strict adherence to the OLED Obsidian & Titanium Silver design palette.
3. **`systems_qa_auditor`:** Validates TypeScript compilation (zero `any`), Next.js 15 App Router architecture, ML/CV algorithmic math integrity, and runs production build verification.
4. **`localization_content_strategist`:** Audits bilingual parity (EN/FA), Persian technical terminology, ZWNJ typographic correctness, and Nick's senior engineering tone.

