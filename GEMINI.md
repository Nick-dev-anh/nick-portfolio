# Project Rules & Specification: Nick's Portfolio

## 1. Project Overview & Persona
- **Name / Brand:** Nick (`@Nick-dev-anh`)
- **Headline / Title:** Applied AI & Python Software Developer
- **Sub-Headline:** Python Automation, LLM Workflows & Backend Data Pipelines
- **Core Focus:** Building applied AI systems, autonomous LLM workflows, automated Python background pipelines, and resilient backend architectures.
- **Tone:** AI-Enthusiastic, curious, innovative, pragmatic, and builder-oriented (passionate about emerging generative models, agentic systems, and high-velocity automation).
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
4. **Session-Based Intro Persistence (`sessionStorage`):**
   - The opening sequence (Neural Preloader $\rightarrow$ Meteorite Ascension $\rightarrow$ 4.5s Tsunami Shockwave) executes exclusively on the **first visit of the browsing session**.
   - Storage Key: `sessionStorage.getItem("nick_portfolio_intro_seen")`.
   - On subsequent visits, internal navigation (e.g. returning from `/demo/[id]`), or page refreshes:
     - `showPreloader` is `false` immediately.
     - `isDocked` is `true` immediately.
     - `QuantumShockwave` remains dormant (`active={false}`).
     - Zero FOUC or flicker: Navbar, Hero, and interactive Canvas start in their fully settled resting positions.
   - **Replay Capability:** A subtle `[↺ Replay System Boot]` trigger in the footer allows visitors/recruiters to re-experience the full cinematic boot on demand without clearing browser session manually.
1. **Opening Animated Preloader & Meteorite Ascension (`Preloader.tsx`):**
   - High-tech initial loading screen featuring an animated **Neural Tensor Network Core** inside a tactical obsidian card with unified electric lime (`#39FF14`) and obsidian (`#05070A`) aesthetics.
   - **Synaptic Node Traveler System:** Nick's miniature monogram logo (`NickLogo`) travels dynamically through the synaptic lines inside the neural network, following a deterministic 7-stage neural loop strictly along rendered SVG lines:
     1. `N0` (Input Top) $\rightarrow$ `N2` (Hidden Top)
     2. `N2` (Hidden Top) $\rightarrow$ `N5` (Output Top)
     3. `N5` (Output Top) $\rightarrow$ `N3` (Center first pass)
     4. `N3` (Center) $\rightarrow$ `N6` (Output Bottom)
     5. `N6` (Output Bottom) $\rightarrow$ `N4` (Hidden Bottom)
     6. `N4` (Hidden Bottom) $\rightarrow$ `N1` (Input Bottom)
     7. `N1` (Input Bottom) $\rightarrow$ **`N3` (Central Incandescent White Core - Final Convergence at 100%)**
   - **Progress-Synchronized Topological Continuity:** Logo position is bound mathematically to the loading progress ($0\% \rightarrow 100\%$) with segment-by-segment cubic acceleration/deceleration, guaranteeing that the logo strictly follows physical network edges, never cuts across empty space or other nodes, and arrives squarely at `N3` at 100% progress without jumping.
   - **Central Convergence & Charging ($100\%$ Progress):** As progress reaches 100%, the logo rests at `N3`, charging the core with a flaring particle bloom before ascending.
   - Precision numeric counter (0% -> 100%), laser progress bar, and cycling system telemetry lines.
   - Snappy ~1.8s duration with instant skip on click or `Esc` key press.
   - **Pre-Ascension Navbar Reveal & Meteorite Ascension System:**
     - Upon reaching 100% progress (or on skip), `onAscend?: () => void` callback fires at $t = 0\text{ms}$ of ascension.
     - The command Navbar (`Navbar.tsx`) slides down and fades in at `z-[59]` (`y: -16px -> 0px`, `opacity: 0 -> 1`), revealing itself before the meteorite arrives so the incoming projectile has a visible destination.
     - The `#navbar-logo-target` slot displays an active **pulsing magnetic docking reticle** (neon radar circle + tactical HUD corner ticks) framing the $36\times36\text{px}$ slot.
     - The Nick monogram converts from the central white node into an incandescent celestial meteorite head that launches from the card center toward the top command Navbar. It features a tapered teardrop plasma flame cone (38px -> 2px), glowing aerodynamic bow shock wave, and trailing stardust ember wake (flaking particles).
     - **Closed-Loop Dynamic Target Homing:** In `Preloader.tsx`, the flight loop continuously queries live coordinates of `#navbar-logo-target` on each animation frame, mathematically guaranteeing 0.00px deviation at docking impact ($p = 1.0$) and eliminating any offset from ongoing Navbar CSS entrance transitions.
     - **Realistic Organic Plasma Shockwave Awakening System:**
       - Upon arrival at `#navbar-logo-target` ($t = 1150\text{ms}$), the flying logo seamlessly hands off to the stationary Navbar `NickLogo` and the Preloader unmounts.
       - A physics-inspired **Realistic Organic Plasma Shockwave** bursts outward from the docking origin $(x_{dock}, y_{dock})$, propagating an organic, directional plasma wavefront across the entire viewport over a cinematic $\sim2400\text{ms}$ duration.
        - **Extreme Breaking Sea Wave Tsunami Profile (Option B):**
          - Monumental 4.5s steady ocean swell traversal ($p^{1.2}$ natural velocity, zero supersonic flash), allowing eyes to track the entire wave rolling from top-left to bottom-right.
          - Volumetric Ocean Water Body Fill: Canvas renders a semi-transparent water body polygon between the crest and trough (`rgba(6, 78, 59, 0.45)` deep ocean emerald to `rgba(57, 255, 20, 0.22)` luminous water), simulating an actual volume of water moving across the screen.
          - Massive 140px Wave Crest Amplitude with curling breakers, deep atmospheric drop-shadow (`36px` blur), thick white-hot sea foam crest (4.5px - 6.0px), and 28 dynamic airborne sea-spray droplets.
        - **Extreme Buoyant Push-Up System:**
          - Submerged at `y: +90px` (`opacity: 0`, `rotate: -4deg`).
          - As the 140px ocean breaker sweeps under each element, the crest powerfully lifts and pushes it high into the air at `y: -65px` (`rotate: +2deg`, brightness surge).
          - Elements gently ride the backside of the swell and settle onto calm water level (`y: 0px`, `rotate: 0deg`) over a fluid 1.4s duration.
        - **Progressive Radial Awakening:** Elements sequentially surf up on the rolling ocean breaker as the wave passes over them:
         1. Command Navbar links & controls ($0\text{ms} \rightarrow 150\text{ms}$).
         2. Hero code framing tags `<html>`, `<body>`, `<h1>` ($180\text{ms} \rightarrow 280\text{ms}$).
         3. Monumental stacked headline (`Hi, I'm Nick, AI engineer`) with stylized glowing initial `N` ($300\text{ms} \rightarrow 500\text{ms}$).
         4. Engineering subtitle & Tactical Obsidian CTA button ($500\text{ms} \rightarrow 680\text{ms}$).
         5. Interactive 3D Spline Ribbon on the right flank ignites into kinetic 60fps life as the wavefront strikes its epicenter ($450\text{ms} \rightarrow 800\text{ms}$).
       - Instant fallback on skip or `prefers-reduced-motion: reduce`.
2. **Command Header (Navbar):**
   - Brand monogram (`Nick.dev`), compact bilingual language toggle (`FA` / `ENG` with fixed-width container guaranteeing 0px CLS), dark/light mode toggle, social links.
   - Navigation links ordered chronologically: `Skills` (`#skills`), `Projects` (`#projects`), `Contact` (`#contact`).
   - Supports 3 transition states: `isPreloading`, `isDocking` (with pulsing magnetic reticle at `z-[59]`), and `isDocked` (with kinetic shockwave impact).
3. **Awwwards Editorial Hero & Interactive 3D Spline Wave (`Hero.tsx` & `SplineWaveCanvas.tsx`):**
   - Directly inspired by Reference 1 (Jack/Awwwards style): minimal, commanding typography with maximum negative space and zero card clutter.
   - Editorial Markup & Typography Hierarchy:
     - Dimmed syntax tags (`<h1>`, `<p>`, `</h1>`, `</p>`) framing the copy.
     - Massive stacked headline:
       ```
       Hi,
       I'm Nick,
       Applied AI & Python Developer
       ```
       with stylized dual-tone glow on the initial letter `N` (Electric Neon Lime `#39FF14` + Emerald `#10B981`).
     - Crisp single-line sub-headline: `Python Automation, LLM Workflows & Backend Data Pipelines`.
     - Single adaptive button: `[Explore Skills & Systems →]` with smooth-scroll to Skills Matrix (`#skills`).
   - **Interactive 3D Parametric Spline Wave Canvas (`SplineWaveCanvas.tsx`):**
     - Hypnotic, flowing generative spline ribbon running on HTML5 Canvas at 60fps.
     - Dual-theme adaptive palette: Electric Neon Lime & Emerald in Dark Mode, Obsidian Charcoal & deep emerald in Light Mode.
4. **Technical Arsenal & Skills Matrix (`SkillsMatrix.tsx` at `#skills`):**
   - Positioned prominently above projects to emphasize core technical foundation in Applied AI, LLMs, RAG, Agents, and Python/FastAPI backends.
   - Grouped into 4 focused domains (`LLMs, RAG & AI Agents`, `Python Backend & APIs`, `Databases & Vector Stores`, `Core ML & Tooling`) with honest proficiency levels (`Core`, `Hands-on`, `Building With`, `Foundational`).
   - Excludes unrelated legacy skills (C#/.NET, SQL Server, Playwright scraping, YOLO).
5. **Applied Projects Showcase (`#projects`):**
   - Staggered scroll-driven entrance reveals (`projectsData.filter(p => p.featured)`).
   - Active featured trio: `FraudGuard AI` (kept), `RAG Document Assistant` (new), `Multi-Tenant AI Support Agent` (new).
   - Preserved legacy projects (`customer-persona-clustering`, `semantic-content-recommender`) remain in `projects.ts` with `featured: false` and working `/demo/[id]` routes for future re-activation.
   - Direct links to dedicated interactive simulator pages (`/demo/[id]`).
6. **Interactive 3D & Dynamic Visualizers Showcase:**
   - **FraudGuard AI Dynamic ROC Curve (`RocCurveVisualizer.tsx`):** Interactive decision threshold ($\tau$) slider.
   - **RAG Document Assistant Simulator (`RagPipelineVisualizer.tsx`):** Interactive chunk size/overlap & top-$k$ ChromaDB cosine retrieval + grounded answer simulator.
   - **Multi-Tenant AI Support Agent Simulator (`AgentTraceVisualizer.tsx`):** Interactive LangGraph ReAct trace & tenant-isolation (`alice` vs `bob`) simulator.
   - **Preserved Visualizers:** `ClusterVisualizer3D.tsx` & `SemanticRadarVisualizer.tsx` retained for archived demo routes.
7. **Interactive Architecture Modals (`ArchModal.tsx`):**
   - Deep-dive into data pipelines, algorithmic trade-offs, and GitHub source links.
8. **Contact & Direct Channels (`ContactForm.tsx`):**
   - 1-Click email copy with instant floating toast feedback.
   - **Tactical Email Dispatcher Popover:** Interactive `[↗]` trigger button opening an OLED obsidian popover with direct webmail links (Gmail Web compose, Outlook Web compose, and default OS `mailto:`), guaranteeing 100% reliable dispatch regardless of whether a desktop mail client is configured in the OS.
   - GitHub & LinkedIn direct integration cards with 3D tilt perspective.
   - Grounded live status indicator (Worldwide Remote, < 24h response guarantee).
9. **Obsidian Footer:**
   - Grounded terminal design with copyright and back-to-top button.
10. **Interactive Neural Tensor Graph Background (`NeuralBackground.tsx`):**
   - High-performance HTML5 Canvas background rendering an interactive constellation of AI tensor nodes and synaptic connections.
   - Omnipresent across both Opening Preloader, Main Site, and all dedicated Interactive Demo simulator pages (`/demo/[id]`): Shares unified interactive styling, cursor proximity tracking, and click shockwaves across the entire application.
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

