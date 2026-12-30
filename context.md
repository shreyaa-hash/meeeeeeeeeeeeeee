# Project Context — Shreya Gupta Portfolio (Midnight Blue / Steel Blue Edition)

## Overview
- **Owner**: Shreya Gupta
- **Direction**: Creative Developer meets Premium Digital Agency
- **Design Identity**: **Midnight Blue / Steel Blue**
  - Deep Midnight: `#101820` (`--rn-bg`)
  - Slate Navy: `#192A36` (`--rn-surface-subtle`, alternating section depth)
  - Steel Blue: `#263B4A` (`--rn-surface`)
  - Muted Ice Blue: `#A9C6D8` (`--rn-accent-primary`)
  - Soft Sky: `#D0E1EB` (`--rn-accent-secondary`)
  - Cloud White: `#F4F5F6` (`--rn-text`)
  - Muted Grey: `#929DA5` (`--rn-text-muted`)
- **Planned Sections**: Home, Projects, Skills, About, Contact, and NYRA AI chatbot
- **Animation Reference**: Dribbble Shot #27542226 (editorial motion, tactile pill interactions, smooth transitions)

## Tech Stack
- **Framework**: React 19.3.1 + Vite 8.4.5 + TypeScript (~7.1.2)
- **Motion & Scroll**:
  - `motion` (`motion/react`) wrapped with `<MotionConfig reducedMotion="user">`
  - `lenis` for inertial smooth scrolling (disabled automatically when `prefers-reduced-motion: reduce` is active)
  - Native CSS Scroll-Driven Animations (`animation-timeline: scroll()`) for the top scroll progress indicator, with a passive JS scroll-listener fallback
- **Icons**: `lucide-react`
- **Styling**: Modular CSS architecture (`src/styles/tokens.css`, `src/styles/global.css`, `src/styles/components.css`) using CSS custom properties, logical properties, fluid `clamp()` typography, and `@container` queries

## Architecture & Directory Structure
```text
shreya-portfolio/
├── context.md
├── process.md
├── vercel.json                   # SPA rewrites preserving /api/* serverless routes
├── .env.example                  # Documented NYRA public/server environment variables
├── api/
│   └── nyra.ts                   # Optional serverless Gemini proxy for NYRA live AI mode
├── index.html                    # SEO, Open Graph, Twitter Card, Google Fonts & Midnight Blue theme-color
├── public/
│   ├── favicon.svg               # Custom Midnight Blue SG monogram favicon
│   ├── Shreya.webp               # 1086x1448 transparent head-to-waist portrait
└── src/
    ├── config/navigation.ts      # Typed SectionId, NAV_ITEMS, NYRA_NAV_ITEM
    ├── data/
    │   ├── about.ts              # Phase 5 typed About narrative, identity highlights & education
    │   ├── contact.ts            # Phase 5 typed Contact configuration (GitHub verified, email/LinkedIn/endpoint placeholders)
    │   ├── nyraKnowledge.ts      # Phase 6 NYRA grounded knowledge base & deterministic FAQ fallback
    │   ├── projects.ts           # Phase 3 typed Projects dataset (01–06) & category filters
    │   └── skills.ts             # Phase 4 typed Skills dataset (39 unique nodes), categories & strengths
    ├── services/
    │   └── nyraClient.ts         # Phase 6 configurable NYRA provider client (live backend or local knowledge)
    ├── hooks/useActiveSection.ts # IntersectionObserver scrollspy
    ├── motion/
    │   ├── presets.ts            # Editorial easing curves, springs, and variants
    │   └── SmoothScrollProvider.tsx
    ├── styles/
    │   ├── tokens.css            # Midnight Blue / Steel Blue palette, typography, spacing, motion tokens
    │   ├── global.css            # Base reset, focus rings, skip link, typography rules
    │   └── components.css        # Layout, navbar, hero, projects showcase, cards, scroll progress
    ├── components/
    │   ├── layout/
    │   │   ├── AmbientBackdrop.tsx
    │   │   ├── Footer.tsx
    │   │   └── Navbar.tsx        # Desktop layoutId pill + accessible mobile drawer
    │   ├── motion/
    │   │   ├── Magnetic.tsx      # Cursor-following magnetic wrapper
    │   │   ├── Reveal.tsx        # GPU-composited viewport reveal
    │   │   └── ScrollProgress.tsx
    │   ├── nyra/
    │   │   └── NyraWidget.tsx    # Phase 6 floating bottom-right NYRA chat assistant
    │   ├── projects/
    │   │   └── ProjectShowcaseCard.tsx # Alternating & wide editorial project showcase
    │   ├── skills/
    │   │   ├── SkillLogo.tsx     # Accurate monochrome brand SVGs & technical icon fallbacks
    │   │   └── SkillsUniverse.tsx # Interactive 3D orbital/neural universe & mobile constellation
    │   └── ui/
    │       ├── Badge.tsx
    │       ├── Button.tsx
    │       ├── Container.tsx
    │       ├── SectionShell.tsx
    │       └── SurfaceCard.tsx   # Pointer-tracked Ice Blue radial spotlight card
    └── sections/
        ├── About.tsx             # Phase 5 Asymmetric Editorial About & Education Timeline
        ├── Contact.tsx           # Phase 5 Contact Channels & Validated Inquiry Form
        ├── Hero.tsx              # Phase 2 Flagship centered-portrait Hero
        ├── HeroFoundation.tsx    # Legacy Phase 1 foundation reference
        ├── NyraInvitation.tsx    # Phase 6 #nyra editorial banner that opens NyraWidget
        ├── Projects.tsx          # Phase 3 Editorial Projects Showcase
        └── Skills.tsx            # Phase 4 Interactive 3D Skills Universe & Beyond the Code
```

## Integrated & Pending Assets
- **Portrait (`public/Shreya.webp`)**: `1086×1448` (`3:4`) transparent portrait integrated into `Hero.tsx` using `object-fit: contain`, `object-position: center bottom`, a subtle Steel/Ice Blue halo behind the subject, and responsive viewport sizing (`max-block-size: 72dvh`).
- **Project Screenshots (`/public/projects/*.webp`)**: Genuine 16:9 (`1440×810`) WebP screenshots captured and integrated for `01` PPTato (`pptato.webp`), `05` Smart Campus Parking (`smart-campus-parking.webp`), and `06` GitHub Clone (`github-clone.webp`). Projects `02` (`oopsie.webp`), `03` (`smart-inventory.webp`), and `04` (`mental-health-prediction.webp`) do not have live deployments yet and continue to render editorial placeholder frames.
- **Project GitHub URLs (`src/data/projects.ts`)**: Public repositories linked for `01` PPTato, `03` Smart Inventory & Supply Chain Analytics (main + backend), `04` Mental Health Score Prediction, and `05` Smart Campus Parking. `02` Oopsie AI (`oopsie`) and `06` GitHub Clone (`github-clone-frontend`) are private repositories and render a clearly labelled `Private Repository` state (the public `github-clone` candidate could not be verified as matching Project 06). Live demos are active for `01`, `05`, and `06`, and pending for `02`, `03`, and `04`.
- **Resume PDF**: `/public/resume.pdf` — currently wired to an interactive placeholder status tooltip in `Navbar.tsx` so no broken download or fake document is served.

## Deployment, Environment & Pending Items
- **Performance & Code Splitting (`vite.config.ts`, `src/App.tsx`)**:
  - `Navbar` and `Hero` load eagerly for fast initial paint; `Projects`, `Skills`, `About`, `Contact`, `NyraInvitation`, and `NyraWidget` load lazily via `React.lazy` + `Suspense`.
  - Vendor chunks split into `vendor-react`, `vendor-motion`, `vendor-scroll`, and `vendor-icons`.
- **NYRA & GitHub Pinned Architecture**:
  - `api/github-pinned.ts` exports a Vercel Web Standard `GET(request: Request)` handler that fetches only pinned repositories for `shreyaa-hash` (via GitHub GraphQL when `GITHUB_TOKEN` is set, or public profile + REST enrichment otherwise) and supports `?readme=<repo>` excerpts.
  - `src/services/githubPinned.ts` is the single frontend source of truth shared by `Projects.tsx` and `NyraWidget.tsx`, using an `8s` `AbortController` timeout, safe JSON/content-type validation, `sessionStorage` caching, and a verified local fallback list of the 5 pinned repositories so skeleton loaders never stall if GitHub or `/api/github-pinned` is temporarily unavailable.
  - `ProjectShowcaseCard.tsx` maps each pinned repo to its `/projects/*.webp` asset in `public/projects/` (`github-clone.webp`, `smart-campus-parking.webp`, `mental-health-prediction.webp`, `portfolio.webp`, `pptato.webp`) with `loading="eager"` and a Rose Noir placeholder fallback on `onError`.
  - `NyraWidget` → `src/services/nyraClient.ts` → optional `api/nyra.ts` (`POST(request: Request)` with `GEMINI_API_KEY` server-side) or deterministic `generateDeterministicNyraReply()` (`Knowledge Mode` fallback).
- **Environment Variables**:
  - `VITE_NYRA_API_URL` (public frontend endpoint, e.g. `/api/nyra`)
  - `GEMINI_API_KEY` (server-only, for `api/nyra.ts`)
  - `NYRA_GEMINI_MODEL` (optional server-only model override, defaults to `gemini-2.5-flash`)
- **Pending User Items**:
  - `CONTACT_CONFIG.email` and `CONTACT_CONFIG.linkedInUrl` in `src/data/contact.ts`
  - `CONTACT_CONFIG.formEndpoint` for live contact form delivery
  - Project screenshots (`/public/projects/*.webp`) and GitHub repo URLs in `src/data/projects.ts`
  - `/public/resume.pdf` for Navbar resume download
  - Live AI deployment of `api/nyra.ts` with `GEMINI_API_KEY` and `VITE_NYRA_API_URL`

## Key Architectural Decisions
1. **CSS Custom Properties over Heavy Utility Bloat**: Tokenized all colors, fluid type scales (`max <= 2.5x min` for WCAG 1.4.4 zoom compliance), radii, and motion curves in `tokens.css` so every future phase stays visually consistent.
2. **Accessibility & Motion Safety**:
   - `<MotionConfig reducedMotion="user">` globally respects OS reduced-motion settings.
   - `Lenis` is skipped when `prefers-reduced-motion: reduce` is enabled.
   - `Navbar` uses `aria-current="page"`, semantic `<nav aria-label="Primary">`, `Escape` key handling, and focus restoration on mobile drawer close.
   - Skip-to-main-content link and `:focus-visible` outlines are styled in Muted Ice Blue / Soft Sky accents.
3. **Single Source of Truth Navigation**: `src/config/navigation.ts` drives both the header, mobile drawer, and `useActiveSection` scrollspy.
