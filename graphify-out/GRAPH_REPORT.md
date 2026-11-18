# Graph Report - hamid's website  (2026-11-18)

## Corpus Check
- Corpus is ~31,603 words - fits in a single context window. You may not need a graph.

## Summary
- 188 nodes · 420 edges · 10 communities (9 shown, 1 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 1,200 input · 800 output

## Community Hubs (Navigation)
- Package & Core Dependencies
- Generative Background & 3D Splines
- Portfolio Presentation & Card Tilt
- Motion & Dynamic Navigation
- Projects & Architecture Modals
- TypeScript Compiler Configuration
- App Shell, Providers & Layout
- Next.js App Router & Simulators
- Engineering Specs & System Protocols
- PostCSS & Tailwind Pipeline

## God Nodes (most connected - your core abstractions)
1. `react` - 27 edges
2. `useLanguage()` - 19 edges
3. `lucide-react` - 18 edges
4. `Home()` - 16 edges
5. `compilerOptions` - 16 edges
6. `useTheme()` - 15 edges
7. `next` - 10 edges
8. `DemoView()` - 9 edges
9. `CardTilt()` - 9 edges
10. `Reveal()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `DemoPage()` --calls--> `DemoView()`  [EXTRACTED]
  src/app/demo/[id]/page.tsx → src/components/DemoView.tsx
- `RootLayout()` --calls--> `Providers()`  [EXTRACTED]
  src/app/layout.tsx → src/components/Providers.tsx
- `Home()` --calls--> `NeuralBackground()`  [EXTRACTED]
  src/app/page.tsx → src/components/background/NeuralBackground.tsx
- `Home()` --calls--> `Navbar()`  [EXTRACTED]
  src/app/page.tsx → src/components/Navbar.tsx
- `Home()` --calls--> `Preloader()`  [EXTRACTED]
  src/app/page.tsx → src/components/Preloader.tsx

## Import Cycles
- None detected.

## Communities (10 total, 1 thin omitted)

### Community 0 - "Package & Core Dependencies"
Cohesion: 0.07
Nodes (33): dependencies, clsx@^2.1.1, lucide-react@^0.475.0, react@^19.0.0, react-dom@^19.0.0, tailwind-merge@^3.0.1, devDependencies, autoprefixer@^10.4.20 (+25 more)

### Community 1 - "Generative Background & 3D Splines"
Cohesion: 0.13
Nodes (22): react, NeuralBackground(), NeuralBackgroundProps, Particle, SplineWaveCanvas(), SplineWaveCanvasProps, DemoView(), HeroProps (+14 more)

### Community 2 - "Portfolio Presentation & Card Tilt"
Cohesion: 0.26
Nodes (19): Home(), AboutSection(), CardTilt(), CardTiltProps, QuantumShockwave(), QuantumShockwaveProps, Reveal(), RevealProps (+11 more)

### Community 3 - "Motion & Dynamic Navigation"
Cohesion: 0.14
Nodes (16): framer-motion@^12.4.7, framer-motion, Navbar(), NavbarProps, NickLogo(), NickLogoProps, DEBRIS_CONFIG, getSynchronizedSynapticPoint() (+8 more)

### Community 4 - "Projects & Architecture Modals"
Cohesion: 0.15
Nodes (14): lucide-react, ArchModalProps, DemoViewProps, ProjectCardProps, ProjectVisualHeader(), ProjectVisualHeaderProps, skillsData, PipelineStep (+6 more)

### Community 5 - "TypeScript Compiler Configuration"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 6 - "App Shell, Providers & Layout"
Cohesion: 0.21
Nodes (11): metadata, RootLayout(), Providers(), LanguageContext, LanguageContextType, LanguageProvider(), ThemeProvider(), Language (+3 more)

### Community 7 - "Next.js App Router & Simulators"
Cohesion: 0.18
Nodes (6): nextConfig, next@^15.1.7, next, DemoPage(), DemoPageProps, projectsData

### Community 8 - "Engineering Specs & System Protocols"
Cohesion: 0.29
Nodes (7): Interactive 3D & Dynamic Visualizers, Multi Sub-Agent Operating Protocol, Nick Engineering Persona, Meteorite Ascension & Synaptic Traveler, Tsunami Surge Awakening System, Dual-Theme Design System, GEMINI.md Project Specification

## Knowledge Gaps
- **6 isolated node(s):** `Nick Engineering Persona`, `Dual-Theme Design System`, `Meteorite Ascension & Synaptic Traveler`, `Tsunami Surge Awakening System`, `Interactive 3D & Dynamic Visualizers` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 75 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Generative Background & 3D Splines` to `Package & Core Dependencies`, `Portfolio Presentation & Card Tilt`, `Motion & Dynamic Navigation`, `Projects & Architecture Modals`, `App Shell, Providers & Layout`, `Next.js App Router & Simulators`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `Nick Engineering Persona`, `Dual-Theme Design System`, `Meteorite Ascension & Synaptic Traveler` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Package & Core Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07394957983193277 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Projects & Architecture Modals` to `Package & Core Dependencies`, `Generative Background & 3D Splines`, `Portfolio Presentation & Card Tilt`, `Motion & Dynamic Navigation`, `Next.js App Router & Simulators`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `Generative Background & 3D Splines` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `next` connect `Next.js App Router & Simulators` to `Package & Core Dependencies`, `Generative Background & 3D Splines`, `Motion & Dynamic Navigation`, `Projects & Architecture Modals`, `App Shell, Providers & Layout`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `Motion & Dynamic Navigation` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._