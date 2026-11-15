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
- **Styling:** Tailwind CSS (with `@tailwindcss/typography` or custom utility classes)
- **Icons:** `lucide-react`
- **Animations:** `framer-motion`
- **Deployment:** Local development first, prepared for static/SSR export (Vercel / GitHub Pages).

---

## 3. Visual Identity & Design System (70-20-10 Rule)
- **70% Deep Obsidian & OLED Black Surfaces:**
  - Background: `#05070A`
  - Card & Container Surfaces: `#0B0F17` / `#0E1420`
  - Subtle Borders: `rgba(255, 255, 255, 0.08)` or `#1E293B`
- **20% Crisp White & Slate Typography:**
  - Primary Text & Headings: `#FFFFFF` / `#F0F6FC`
  - Secondary Text / Descriptions: `#94A3B8` / `#64748B`
  - Structural separators and card accents.
- **10% Electric Lime Green Accents:**
  - Accent Color: `#39FF14` / `#16E064`
  - Glowing status pills (`🟢 Available for Opportunities`), hover rings, active filters, and primary CTA buttons.
  - Interactive highlights and metrics badges.

---

## 4. Key Sections & Functional Deliverables
1. **Header & Navigation Bar:**
   - Brand logo (`Nick.dev`), navigation links (Projects, Skills, About, Contact), and quick social links.
2. **Hero Bento Grid:**
   - Avatar (`avatar_square.jpg`) with subtle lime glow.
   - Live availability radar pill (`🟢 Available for freelance contracts & full-time roles`).
   - Impact metrics cards (e.g., *99.8% Anomaly ROC-AUC*, *Sub-50ms Latency*, *High-Throughput Scrapers*).
   - Fast-action buttons: 1-click **"Copy Email"** with toast confirmation, **"Explore Projects"**, and **"View Resume"**.
3. **Featured Projects Showcase (The Core 3 Ready Systems):**
   - **FraudGuard AI:** Real-time transaction fraud scoring, Balanced Random Forest, handling extreme 0.17% fraud class imbalance, dynamic threshold slider.
   - **Customer Persona & 3D Clustering:** Unsupervised customer segmentation using K-Means and PCA dimensionality reduction.
   - **Semantic Content Recommender:** NLP semantic search & recommendation engine using TF-IDF, cosine similarity, and hybrid ranking.
   - *Each project card includes:*
     - Problem & Solution overview.
     - Key metrics and technical tags.
     - Interactive **"How It Works" Architecture Modal** (data pipeline breakdown from input to decision).
     - Direct GitHub & live preview links.
4. **Technical Arsenal & Skills Matrix:**
   - Grouped into: *AI & Machine Learning*, *Backend & Architecture (.NET / Python)*, *Data & Automation (Playwright/Pydantic)*, and *Modern Web & Tools*.
5. **About Me / CS Philosophy:**
   - Concise narrative on computer science background, pragmatic engineering philosophy, and building dependable software.
6. **Contact & Connect Section:**
   - Interactive Contact Form (Name, Email, Message) with instant visual validation and success state.
   - 1-Click Copy Email action.
   - Direct links to GitHub and LinkedIn profiles.
7. **Footer:**
   - Clean copyright, tech stack disclosure, and back-to-top button.

---

## 5. Folder & Architecture Structure
```
hamid's website/
├── public/
│   └── assets/              # Avatar, banners, project screenshots/icons
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout, fonts, meta tags
│   │   ├── page.tsx         # Main portfolio single-page application
│   │   └── globals.css      # Tailwind directives, custom scrollbars, keyframes
│   ├── components/
│   │   ├── Navbar.tsx       # Top navigation bar
│   │   ├── Hero.tsx         # Bento hero grid with avatar & live status
│   │   ├── ProjectCard.tsx  # Individual project card with architecture preview
│   │   ├── ArchModal.tsx    # Interactive "How It Works" modal
│   │   ├── SkillsMatrix.tsx # Categorized skill badges & icon grid
│   │   ├── AboutSection.tsx # Bio & engineering philosophy
│   │   ├── ContactForm.tsx  # Interactive contact form & email copy
│   │   └── Footer.tsx       # Footer bar
│   ├── data/
│   │   ├── projects.ts      # Project details, metrics, and architecture steps
│   │   ├── skills.ts        # Technical skills and categories
│   │   └── profile.ts       # Social links, contact info, bio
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
- Strict TypeScript: No `any` types; all data structures must have explicit interfaces.
- Component modularity: Each UI piece isolated in `components/`.
- Accessibility (a11y): Maintain high contrast (>7:1 on dark mode), clear aria labels on interactive elements.
- Clean animations: Smooth Framer Motion transitions with reduced motion fallbacks.
- Mobile responsiveness: Tested across mobile (360px+), tablet, and desktop (1280px+).
