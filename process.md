# Build Process & Phase Log — Shreya Gupta Portfolio

## Phase Roadmap (7 Phases)
- **Phase 1 — Foundation & Rose Noir Design System** *(Completed)*
- **Phase 2 — Flagship Home / Hero Experience** *(Completed)*
- **Phase 3 — Projects Showcase & Interactive Case Studies** *(Completed)*
- **Phase 4 — Interactive 3D Skills Experience** *(Completed)*
- **Phase 5 — About & Contact Experience** *(Completed)*
- **Phase 6 — Contact Experience & Interactive Inquiry** *(Pending)*
- **Phase 6 — NYRA: Personal AI Portfolio Assistant** *(Completed)*

---

## Phase 1 Summary (Completed)
### What Was Built
1. **Project Setup**: Created `shreya-portfolio` with React 19, Vite 8, and TypeScript. Installed `motion`, `lenis`, and `lucide-react`.
2. **Rose Noir Design System**:
   - Defined core palette (`#171416`, `#35232D`, `#B87591`, `#D8AFC0`, `#F7F1ED`), glass surfaces, borders, and glow tokens in `src/styles/tokens.css`.
   - Configured Google Fonts (`Syne`, `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`) and custom SVG favicon in `index.html`.
   - Implemented fluid `clamp()` typography, logical CSS properties, `dvh`/`dvw` sizing, and accessible focus states in `src/styles/global.css`.
3. **Animation Architecture**:
   - Created `src/motion/presets.ts` with editorial cubic-bezier curves (`[0.22, 1, 0.36, 1]`) and spring configs.
   - Built `SmoothScrollProvider.tsx` (`Lenis`), `Reveal.tsx`, `Magnetic.tsx`, and `ScrollProgress.tsx` (CSS `animation-timeline: scroll()` with JS fallback).
4. **Reusable UI & Layout Shell**:
   - Built `Container`, `Badge`, `Button` (with optional magnetic interaction), `SurfaceCard` (with pointer-tracked spotlight), and `SectionShell`.
   - Built `Navbar` (with `layoutId` sliding pill, `useActiveSection` scrollspy, NYRA AI pill, and accessible mobile drawer), `AmbientBackdrop`, and `Footer`.
5. **Section Placeholders**:
   - Built `HeroFoundation` (`#home`) and `SectionPlaceholder` slots for `#projects`, `#skills`, `#about`, `#contact`, and `#nyra`.

### Verification Results
- `npm run build` (`tsc -b && vite build`): **Passed** cleanly in 796ms with 0 errors.
- `vite preview` smoke test on `http://localhost:4173`: **Passed** (`STATUS_OK true`).
- *Environment Note*: `npm run lint` (`oxlint`) could not run locally because Windows Application Control blocked `@oxlint/binding-win32-x64-msvc/oxlint.win32-x64-msvc.node`.

---

## Phase 2 Summary (Completed)
### What Was Built
1. **Refined Navbar (`src/config/navigation.ts`, `src/components/layout/Navbar.tsx`)**:
   - Centered desktop pill navigation featuring `Projects`, `Skills`, `About`, and `Contact` with `layoutId="rn-nav-pill"` active indicator and `aria-current="page"`.
   - Added a magnetic resume download icon button (`FileDown`) on the right with an accessible status tooltip (`Resume placeholder · add /public/resume.pdf`).
   - Kept the accessible mobile drawer with `Home`, `Projects`, `Skills`, `About`, `Contact`, `NYRA AI`, and `Resume (Placeholder)`.
2. **Flagship Centered-Portrait Hero (`src/sections/Hero.tsx`, `src/styles/components.css`)**:
   - Built a 3-column desktop / stacked mobile editorial stage (`rn-hero-stage`) using existing Rose Noir tokens (`#171416`, `#35232D`, `#B87591`, `#D8AFC0`, `#F7F1ED`).
   - Implemented a **large centered head-to-waist portrait cutout** (`rn-hero-portrait-frame`) with a cinematic `clip-path` + scale reveal, studio rim-light halo, bottom waist fade, and clearly labeled SVG cutout placeholder.
   - Added multi-layer scroll parallax (`useScroll` + `useTransform` via `motion/react`) across the oversized background typography (`SHREYA GUPTA`), portrait stage, intro column, and right floating craft card, all guarded by `useReducedMotion()`.
   - Added floating decorative orbital rings, `Interactive Motion` chip, magnetic CTAs (`View Selected Work`, `Let’s Collaborate`), and a `SCROLL TO EXPLORE` cue.
3. **Preserved Placeholders**:
   - `Projects`, `Skills`, `About`, `Contact`, and `NYRA AI` remain clean `SectionPlaceholder` slots in `src/App.tsx`.

### Verification Results
- `npm run build` (`tsc -b && vite build`): **Passed** cleanly in 595ms with 0 errors.
- `vite preview` smoke test on `http://localhost:4174`: **Passed** (`PREVIEW_OK true`).

---

## Phase 2 Refinement — Hero Personalization & Portrait Integration (Completed)
### What Was Updated
1. **Personalized Hero Copy (`src/sections/Hero.tsx`)**:
   - Updated headline to `"Building intelligent"` / `"digital experiences."` with `digital experiences.` styled in `Instrument Serif` italic and dusty rose (`--rn-accent-primary`).
   - Updated description to `"I'm Shreya Gupta — a Full-Stack Developer passionate about AI-powered applications, problem-solving and building products that make an impact."`
2. **Discipline Card (`src/sections/Hero.tsx`)**:
   - Updated title to `Full-Stack Development & AI Innovation` and tags to `Full-Stack Development`, `AI / ML & Generative AI`, and `DSA & Problem Solving`, preserving the glass-card styling.
3. **Actual Portrait Integration (`public/shreya.webp`, `src/sections/Hero.tsx`, `src/styles/components.css`)**:
   - Removed the thick white sticker outline and outer gray stroke from `public/shreya.webp` via exterior connected-component flood-fill while preserving WebP transparency and the original photograph intact.
   - Replaced the temporary SVG silhouette and placeholder badge with `<img src="/shreya.webp" ... />` using `object-fit: contain`, `object-position: center top`, and `transform: scale(1.62)` (`transform-origin: 50% 6%`) for a prominent head-to-waist composition with no black rectangular background.
   - Retained the Rose Noir rim-light halo, bottom waist fade, and cinematic `clip-path` + scale reveal animation (with `useReducedMotion()` fallback).
4. **Changed Files**:
   - `public/shreya.webp` (cleaned sticker outline, preserved transparency)
   - `src/sections/Hero.tsx`
   - `src/styles/components.css`
   - `context.md`
   - `process.md`

### Testing & Remaining Issues
- `npm run build` (`tsc -b && vite build`): **Passed** cleanly in 615ms with 0 errors.
- `vite preview` smoke test (`http://localhost:4175/` & `/shreya.webp`): **Passed** (`HTML_OK true 200`, `WEBP_OK true 200`, `16024` bytes).

---

## Palette Transformation — Midnight Blue / Steel Blue Design System (Completed)
### What Was Updated
1. **Centralized Design Tokens (`src/styles/tokens.css`, `src/styles/global.css`)**:
   - Replaced Rose Noir tokens with the Midnight Blue / Steel Blue palette:
     - Deep Midnight `#101820` (`--rn-bg`), Deep `#0B1117` (`--rn-bg-deep`), Slate Navy `#192A36` (`--rn-surface-subtle`), Steel Blue `#263B4A` (`--rn-surface`), Elevated `#2F485A` (`--rn-surface-elevated`)
     - Muted Ice Blue `#A9C6D8` (`--rn-accent-primary`), Soft Sky `#D0E1EB` (`--rn-accent-secondary`), Cloud White `#F4F5F6` (`--rn-text`), Muted Grey `#929DA5` (`--rn-text-muted`)
   - Updated borders, focus outlines, glassmorphism surfaces, glows, and shadows to cool midnight-blue tones.
2. **Components, Layout & Metadata (`src/styles/components.css`, `index.html`, `public/favicon.svg`, `src/sections/*`, `src/components/layout/*`, `src/motion/presets.ts`)**:
   - Updated ambient backdrop glows and grid lines, navbar glass pill and mobile drawer, Hero ghost typography, orbital rings, portrait halo, discipline card, buttons/hover shadows, alternating Slate Navy section depth (`.rn-section:nth-of-type(even)`), cards/spotlights, scroll progress bar, footer, and `SG` monogram favicon.
   - Preserved the pixel-faithful transparent portrait (`public/shreya.webp`) and all existing layouts, typography, and motion/Lenis architecture.
3. **Quality Check**:
   - Searched `index.html`, `public/favicon.svg`, and `src/` for leftover Rose Noir hex/RGB/text values: **0 matches remaining**.
   - `npm run build` (`tsc -b && vite build`): **Passed** cleanly with 0 errors.

---

## Portrait Cutout & Responsive Placement Refinement (Completed)
- **Cutout Refinement (`public/shreya.webp`)**: Cropped the original pixel-faithful photograph (with white sticker border removed and edges decontaminated) to a dedicated `720×960` (`3:4`) head-to-waist composition with smooth anti-aliased alpha edges and zero AI facial modification.
- **Responsive Placement (`src/sections/Hero.tsx`, `src/styles/components.css`)**:
  - Updated `<img>` to `width={720}` `height={960}` with `object-fit: contain` and `object-position: center bottom` (eliminating CSS zoom transforms).
  - Added responsive container sizing across mobile (`min(84dvw, 24rem)`), tablet (`min(62dvw, 26rem)`), laptop (`min(36dvw, 28rem)`), and large desktop (`min(34dvw, 30rem)`), capped at `max-block-size: 72dvh` with a subtle Steel/Ice Blue halo behind the portrait and a `24%` bottom fade.
- **Verification**: `npm run build` and `vite preview` smoke test passed with 0 errors.
- **Responsive & Accessibility Review**: Verified CSS grid breakpoints (`< 64rem` stacked mobile/tablet order vs `>= 64rem` 3-column desktop), `overflow: clip` containment, CTA visibility, and `useReducedMotion()` / `prefers-reduced-motion` guards in `Hero.tsx` and `components.css`.
- **Remaining Issues**:
  - Visual browser screenshot rendering at desktop/tablet/mobile was not run in this environment (verified via build, HTTP asset serving, and CSS/JSX inspection).
  - `/public/resume.pdf` remains a placeholder in `Navbar.tsx` until the final resume PDF is supplied.
  - `npm run lint` (`oxlint`) remains blocked by Windows Application Control on the native binary.

---

## Next Steps (Phase 4 — Skills & Creative Capabilities Matrix)
1. Implement Phase 3 first? *(Completed below)*

---

## Phase 3 Summary — Editorial Projects Showcase (Completed)
### What Was Implemented
1. **Typed Project Data (`src/data/projects.ts`)**:
   - Defined `ProjectItem`, `ProjectCategory`, `ProjectLayoutVariant`, `PROJECT_FILTERS`, and all 6 projects (`01` PPTato, `02` Oopsie AI, `03` Smart Inventory & Supply Chain Analytics, `04` Mental Health Score Prediction, `05` Smart Campus Parking, `06` GitHub Clone).
   - Configured verified live URLs (`https://pp-tato.vercel.app/`, `https://pptato.onrender.com/`, `https://hsrp-smart-parking-demo.onrender.com/`, `https://github-clone-frontend-iota.vercel.app/`) with `target="_blank" rel="noopener noreferrer"`.
2. **Editorial Showcase Component (`src/components/projects/ProjectShowcaseCard.tsx`)**:
   - Implemented 3 intentional layout variants (`featured-split`, `reverse-split`, `editorial-wide`) so projects alternate and vary visually.
   - Added large `01`–`06` editorial numbering, category badges, domain tags, magnetic action buttons (`Live Demo`, `Backend API`, and `GitHub · Link Pending` placeholder state), and clearly labeled screenshot placeholder frames.
3. **Projects Section (`src/sections/Projects.tsx`, `src/App.tsx`, `src/styles/components.css`)**:
   - Added section introduction (`SELECTED WORK — 2025/26`, `"Ideas turned into real-world experiences."`) and interactive category filter tabs (`All Projects`, `AI & ML`, `Web Platforms`, `IoT & Analytics`) with `layoutId="rn-project-filter-pill"` sliding pill animation.
   - Wired `<Projects />` into `src/App.tsx`, replacing the `#projects` placeholder while keeping `#skills`, `#about`, `#contact`, and `#nyra` untouched.
4. **Animations**:
   - Staggered card entrance (`whileInView`), scroll-triggered `clipPath` + scale media reveal, subtle `useScroll`/`useTransform` media parallax, smooth image hover scale, and `Magnetic` CTAs — all guarded by `useReducedMotion()` / `prefers-reduced-motion`.

### Commands to Run & Test
- `npm run dev` — Local development server
- `npm run build` — TypeScript check (`tsc -b`) + Vite production bundle (passed in 1.02s, 0 errors)
- `npm run preview` — Preview production build (smoke tested on `http://localhost:4182/`, `HTML_OK true 200`, `PORTRAIT_OK true 200`)

### Missing Screenshots, Links & Known Issues
- **Missing Screenshots**: None supplied in workspace yet for Projects `01`–`06` (`/public/projects/pptato.webp`, `oopsie-ai.webp`, `smart-inventory.webp`, `mental-health.webp`, `smart-campus-parking.webp`, `github-clone.webp`).
- **Missing GitHub Links**: Repository URLs for all 6 projects (`01`–`06`) and Oopsie AI's local/remote repo for stack inspection were not available in the workspace; placeholder `GitHub · Link Pending` actions are shown without inventing URLs or unverified tech stacks.
- **Next Step**: Phase 4 — Skills & Creative Capabilities Matrix (awaiting user approval).

---

## Phase 4 Summary — Interactive 3D Skills Experience (Completed)
### Features Implemented
1. **Typed Skills & Strengths Dataset (`src/data/skills.ts`)**:
   - Defined `SkillNode`, `SkillCategoryId`, `SKILL_CATEGORIES` (`All`, `Languages`, `Frontend`, `Backend`, `Database`, `AI / ML`, `Generative AI`, `Tools`), and 39 unique, deduplicated technology nodes (e.g., `Python` appears once and maps to `languages`, `backend`, and `ai-ml`).
   - Defined neural `connections` between related stack technologies and `BEYOND_THE_CODE` strengths (`Problem Solving`, `DSA & Algorithms`, `Continuous Learning`).
   - Zero proficiency percentages or unsupported claims.
2. **Accurate Technology Logos (`src/components/skills/SkillLogo.tsx`)**:
   - Built monochrome SVG brand marks for Python, Java, JavaScript, TypeScript, HTML5, CSS3, React, Tailwind CSS, Vite, FastAPI, Flask, Spring Boot, MongoDB/Atlas, OpenCV, Git, GitHub, VS Code, Postman, Vercel, Render, FFmpeg, Ollama, and Raspberry Pi, paired with `lucide-react` technical icons for conceptual capabilities (SQL, REST APIs, JWT Authentication, ML, DL, NLP, Computer Vision, OCR, LLMs, RAG, Generative AI, AI Integration, IoT, Data Analytics).
3. **Interactive 3D Neural Universe (`src/components/skills/SkillsUniverse.tsx`, `src/styles/components.css`)**:
   - **Desktop & Tablet (`>= 48rem`)**: 3D-perspective stage (`perspective: 1200px`) with 3 tilted rotating orbital rings, ambient core glow, SVG neural connection lines, 3 depth layers (`front`, `mid`, `back`), 3 importance sizes (`lg`, `md`, `sm`), subtle CSS GPU float animations, and `motion/react` spring pointer parallax (`useMotionValue` + `useSpring` + `useTransform`).
   - **Hover & Click**: Hover/focus scales nodes, intensifies glow, illuminates connected neural edges, and shows an accessible `role="tooltip"` with name and category. Clicking or pressing Enter/Space selects the node and updates the **Selected Technology Inspector** with category, summary, and clickable connected-stack chips.
   - **Mobile (`< 48rem`)**: Switches to a dedicated touch-friendly constellation grid (`min-block-size: 2.75rem` pills) with zero overcrowding or horizontal overflow.
   - **Reduced Motion**: Respects `useReducedMotion()` and `@media (prefers-reduced-motion: reduce)` by disabling orbital spins, float animations, and pointer parallax.
4. **Skills Section & Integration (`src/sections/Skills.tsx`, `src/App.tsx`)**:
   - Added `03 / MY TECH STACK` section intro (`"The tools behind what I create."`), sliding `layoutId="rn-skills-filter-pill"` category tabs, `SkillsUniverse`, and the `"Beyond the code."` 3-card grid using `SurfaceCard`.
   - Replaced the `#skills` placeholder in `src/App.tsx` with `<Skills />` while keeping `#about`, `#contact`, and `#nyra` untouched.

### Files Created & Modified
- Created: `src/data/skills.ts`, `src/components/skills/SkillLogo.tsx`, `src/components/skills/SkillsUniverse.tsx`, `src/sections/Skills.tsx`
- Modified: `src/App.tsx`, `src/styles/components.css`, `context.md`, `process.md`

### Testing Instructions
- `npm run dev` — Inspect `#skills` across desktop (`>= 64rem`), tablet (`48rem`–`63.99rem`), and mobile (`< 48rem`) viewports.
- Verify category filtering (`All` through `Tools`), node hover tooltips, click/keyboard selection, connected-chip navigation, and `prefers-reduced-motion`.
- `npm run build` — Run TypeScript check (`tsc -b`) and Vite production bundle.

### Known Issues & Next Phase
- Visual browser screenshot verification at desktop/tablet/mobile was not run in this environment; verified via `npm run build`, `vite preview`, and responsive CSS/JSX inspection.
- **Next Phase**: Phase 5 — About, Experience Timeline & Narrative (completed below).

---

## Phase 5 Summary — About & Contact Experience (Completed)
### Features Implemented
1. **Typed About & Contact Data (`src/data/about.ts`, `src/data/contact.ts`)**:
   - Defined `ABOUT_COPY`, `IDENTITY_HIGHLIGHTS` (`01 — Full-Stack Development`, `02 — AI & Innovation`, `03 — DSA & Problem Solving`), and `EDUCATION` (`B.Tech — Computer Science & Engineering (IoT)`, `Noida Institute of Engineering and Technology (NIET), Greater Noida`, `Expected Graduation: 2028`).
   - Defined `CONTACT_CONFIG` with verified `githubUrl: 'https://github.com/shreyaa-hash'` and clearly documented placeholders for `email`, `linkedInUrl`, and `formEndpoint`.
2. **Editorial About Section (`src/sections/About.tsx`)**:
   - Asymmetric 2-column editorial layout with `04 / A LITTLE ABOUT ME`, `"Curious mind. Builder at heart."`, subtle scroll-linked `ABOUT` watermark (`useScroll` + `useTransform` guarded by `useReducedMotion()`), narrative copy, compact education timeline block, and interactive `SurfaceCard` highlights (`01`–`03`).
3. **Contact Section & Validated Inquiry Form (`src/sections/Contact.tsx`)**:
   - `05 / COLLABORATE` with `"Let's build something amazing together."`, subtle ambient radial glow, and three prominent contact cards:
     - **Email (`Get in touch`)**: Renders `mailto:` when `CONTACT_CONFIG.email` is configured; currently shows an honest pending-configuration state.
     - **GitHub (`Explore my GitHub`)**: Opens `https://github.com/shreyaa-hash` in a new tab (`target="_blank" rel="noopener noreferrer"`).
     - **LinkedIn (`Connect on LinkedIn`)**: Renders a clearly documented `LinkedIn · Link Pending` state until the verified URL is supplied.
   - Minimal contact form (`Name`, `Email`, `Message`, `Send Message`) with client-side validation, accessible labels/errors, and honest integration-required feedback (no fake message delivery).
4. **Integration & Styling (`src/App.tsx`, `src/styles/components.css`)**:
   - Replaced `#about` and `#contact` placeholders with `<About />` and `<Contact />`; preserved `#nyra` placeholder for Phase 7.

### Files Created & Modified
- Created: `src/data/about.ts`, `src/data/contact.ts`, `src/sections/About.tsx`, `src/sections/Contact.tsx`
- Modified: `src/App.tsx`, `src/styles/components.css`, `context.md`, `process.md`

### Commands & Testing Instructions
- `npm run dev` — Inspect `#about` and `#contact` across desktop (`>= 64rem`), tablet, and mobile viewports.
- `npm run build` — Run `tsc -b && vite build`.
- Verify GitHub external link (`https://github.com/shreyaa-hash`), form validation states, and pending states for email/LinkedIn/form endpoint.

### Missing Information, Known Issues & Next Steps
- **Missing**: Shreya's email address (`CONTACT_CONFIG.email`), verified LinkedIn URL (`CONTACT_CONFIG.linkedInUrl`), and live form submission endpoint (`CONTACT_CONFIG.formEndpoint`).
- **Environment Note**: Live visual browser screenshot inspection was not run in this environment; verified via `npm run build` and responsive CSS/JSX inspection.
- **Next Phase**: Phase 6/7 — NYRA AI Conversational Assistant (awaiting explicit user approval).

---

## Phase 6 Summary — NYRA: Personal AI Portfolio Assistant (Completed)
### What Was Implemented
1. **Grounded Knowledge Base & Deterministic Fallback (`src/data/nyraKnowledge.ts`)**:
   - Built from verified portfolio data (`ABOUT_COPY`, `EDUCATION`, `IDENTITY_HIGHLIGHTS`, `PROJECTS`, `SKILLS`, `CONTACT_CONFIG`).
   - Includes `NYRA_IDENTITY`, `NYRA_SUGGESTED_QUESTIONS` (6 opening prompts), `NYRA_SYSTEM_PROMPT`, and `generateDeterministicNyraReply()` supporting project-specific queries (`PPTato`, `Oopsie AI`, `Smart Inventory`, `Mental Health`, `Smart Campus Parking`, `GitHub Clone`), skills/AI queries, education, internships/opportunities, contact links, follow-up chips, section deep-links, and off-topic redirection.
2. **Configurable Provider Architecture (`src/services/nyraClient.ts`, `api/nyra.ts`)**:
   - **Architecture**: `React Frontend (NyraWidget)` → `nyraClient.ts` → `Optional Backend Proxy (/api/nyra)` → `Google Gemini API (server-side)`.
   - **Fallback Strategy**: When `VITE_NYRA_API_URL` is not configured, `nyraClient.ts` runs `generateDeterministicNyraReply()` and reports `mode: 'local-knowledge'` (`Knowledge Mode` badge, never faking a live AI connection).
   - **Serverless Proxy (`api/nyra.ts`)**: Zero-dependency `Request`/`Response` handler that reads `GEMINI_API_KEY` (and optional `NYRA_GEMINI_MODEL`) strictly on the server, validates input (`<= 600` chars, history capped at 6 turns), and injects grounded `PORTFOLIO_CONTEXT`.
3. **Floating NYRA Chat Widget & Invitation (`src/components/nyra/NyraWidget.tsx`, `src/sections/NyraInvitation.tsx`, `src/App.tsx`, `src/styles/components.css`)**:
   - Fixed bottom-right circular launcher with ambient glow, float animation, and `"Ask NYRA about Shreya"` tooltip.
   - Open dialog with `Knowledge Mode` / `Online` status badge, Minimize & Close controls, safe URL rendering (no `dangerouslySetInnerHTML`), Copy button, suggested/follow-up chips, section jump buttons, typing indicator, error + Retry button, `Enter` to send, `Shift + Enter` for newline, `Escape` to close, and mobile viewport-safe layout.
   - Added `NyraInvitation` at `#nyra` so the mobile nav link and bottom banner open `NyraWidget` directly.

### Environment Variables & Security
- **Server-only (to activate live AI via `api/nyra.ts`)**:
  - `GEMINI_API_KEY` — Google Gemini API key (keep strictly on server; never prefix with `VITE_`).
  - `NYRA_GEMINI_MODEL` — Optional model override (defaults to `gemini-2.5-flash`).
- **Frontend public**:
  - `VITE_NYRA_API_URL` — Optional endpoint URL (e.g. `/api/nyra`) pointing to the deployed backend proxy.
- **Security**: No API keys in frontend code, input length capped at `600` chars, history capped at 6 turns, safe React text/link rendering without HTML injection, external links use `rel="noopener noreferrer"`.

### Local Setup, Testing & Limitations
- **Run locally**: `npm run dev` (works immediately in `Knowledge Mode` without API keys).
- **Build check**: `npm run build` (`tsc -b && vite build`).
- **Limitation**: Live AI responses require deploying `api/nyra.ts` (or equivalent backend) with `GEMINI_API_KEY` and setting `VITE_NYRA_API_URL`. Email (`CONTACT_CONFIG.email`) and LinkedIn (`CONTACT_CONFIG.linkedInUrl`) remain pending configuration.
- **Next Phase**: Phase 7 / Polish & Deployment (completed below).

---

## Phase 7 Summary — Final Polish, Performance, QA & Deployment Readiness (Completed)
### What Was Audited & Polished
1. **Performance & Code Splitting (`src/App.tsx`, `vite.config.ts`)**:
   - Kept `Navbar` and `Hero` eager for instant above-the-fold rendering, and lazy-loaded `Projects`, `Skills`, `About`, `Contact`, `NyraInvitation`, and `NyraWidget` via `React.lazy` + `Suspense`.
   - Added vendor chunk splitting (`vendor-react`, `vendor-motion`, `vendor-scroll`, `vendor-icons`) in `vite.config.ts`.
   - Reduced main entry JS bundle from **452.71 kB** (gzip `143.62 kB`) to **30.50 kB** (gzip `10.88 kB`).
2. **SEO & Social Sharing (`index.html`)**:
   - Updated `<title>` to `Shreya Gupta | Full-Stack Developer & AI Enthusiast` and `<meta name="description">`.
   - Added `robots`, Open Graph (`og:type`, `og:title`, `og:description`, `og:image`), and Twitter/X (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) tags using `/Shreya.webp`.
3. **Asset & Deployment Readiness (`public/`, `vercel.json`, `.env.example`)**:
   - Verified `public/Shreya.webp` (`1086×1448`, exact case match with `Hero.tsx`) and `public/favicon.svg`.
   - Removed unused Vite template leftover `public/icons.svg`.
   - Added `vercel.json` with SPA rewrites preserving `/api/*` serverless routes, and `.env.example` documenting `VITE_NYRA_API_URL`, `GEMINI_API_KEY`, and `NYRA_GEMINI_MODEL`.

### Commands to Run & Deploy
- **Local Dev**: `npm run dev`
- **Production Build**: `npm run build` (`tsc -b && vite build` — passed in `1.30s`, 0 errors)
- **Local Preview**: `npm run preview`
- **Deploy (Vercel)**:
  1. Connect repository to Vercel (Vite framework preset).
  2. Optionally set `GEMINI_API_KEY` (server-side) and `VITE_NYRA_API_URL=/api/nyra` to activate live AI responses in `api/nyra.ts`.
  3. Deploy (`vercel --prod` or Git push).

### Remaining Pending Items
- `CONTACT_CONFIG.email` and `CONTACT_CONFIG.linkedInUrl` in `src/data/contact.ts`
- `CONTACT_CONFIG.formEndpoint` for live contact form delivery
- Remaining missing project screenshots: `/public/projects/oopsie.webp`, `smart-inventory.webp`, and `mental-health-prediction.webp` (projects without confirmed live deployments). Real 16:9 WebP screenshots (`1440×810`) are now captured and active for `pptato.webp`, `smart-campus-parking.webp`, and `github-clone.webp`.
- Live demos for Projects `02` (Oopsie AI), `03` (Smart Inventory), and `04` (Mental Health Score Prediction)
- Public source visibility/confirmation for `02` Oopsie AI (`oopsie` — Private) and `06` GitHub Clone (`github-clone-frontend` — Private; `github-clone` candidate unverified)
- `/public/resume.pdf` for the Navbar resume button
- Environment note: `npm run lint` (`oxlint`) remains blocked by Windows Application Control on `@oxlint/binding-win32-x64-msvc`, and live browser screenshot testing across viewports was not run in this environment.

---

## Project Links Update (Completed)
- **01. PPTato**: Live Demo (`https://pp-tato.vercel.app/`), Backend API (`https://pptato.onrender.com/`), Public GitHub (`https://github.com/shreyaa-hash/PPTato-`).
- **02. Oopsie AI**: Live Demo pending; Repository (`https://github.com/shreyaa-hash/oopsie`) is **Private** — rendered as `Private Repository`.
- **03. Smart Inventory & Supply Chain Analytics**: Live Demo pending; Public GitHub (`https://github.com/shreyaa-hash/SMART-INVENTORY-SUPPLY-CHAIN-ANALYTICS-PLATFORM`) + Backend Source (`https://github.com/shreyaa-hash/smart-inventory-backend`).
- **04. Mental Health Score Prediction**: Live Demo pending; Public GitHub (`https://github.com/shreyaa-hash/mental_health_scoreprediction`).
- **05. Smart Campus Parking**: Live Demo (`https://hsrp-smart-parking-demo.onrender.com/`), Public GitHub (`https://github.com/shreyaa-hash/hsrp-smart-campus-parking`).
- **06. GitHub Clone**: Live Demo (`https://github-clone-frontend-iota.vercel.app/`); `github-clone-frontend` is **Private** and public candidate `github-clone` could not be verified as matching this project — rendered as `Private Repository`.


---

## Production Deployment Fix — `/api/github-pinned`, Fallback & Project Screenshots (Completed)
### Root Cause Diagnosed
- `api/github-pinned.ts` and `api/nyra.ts` previously used `export default async function handler(request: Request)` instead of Vercel Node.js Web Standard named HTTP method exports (`export async function GET(request: Request)` / `export async function POST(request: Request)`). In Vercel production, `@vercel/node` treated `export default` as `(req, res)`, causing `/api/github-pinned` to fail/hang and leaving `Projects.tsx` stuck on skeleton loaders (which also prevented `ProjectShowcaseCard` screenshots from mounting).
- `src/services/githubPinned.ts` lacked an `AbortController` timeout, content-type guard, and a verified local fallback list for pinned repositories.

### Fixes Implemented
1. **Vercel Serverless Handler Signature (`api/github-pinned.ts`, `api/nyra.ts`, `vite.config.ts`)**:
   - Switched `api/github-pinned.ts` to `export async function GET(request: Request)` and `api/nyra.ts` to `export async function POST(request: Request)`.
   - Updated `vite.config.ts` dev middleware to invoke `mod.GET ?? mod.default`.
2. **Frontend Timeout & Verified Pinned Fallback (`src/services/githubPinned.ts`)**:
   - Added an `8000ms` `AbortController` timeout, `content-type: application/json` validation, and `VERIFIED_PINNED_FALLBACK` containing only the 5 currently pinned repositories on `github.com/shreyaa-hash` so `Projects.tsx` always resolves out of `loading`.
3. **Eager Project Screenshots (`src/components/projects/ProjectShowcaseCard.tsx`)**:
   - Verified all 5 `/projects/*.webp` files in `public/projects/` and set `loading="eager"` so horizontally off-screen gallery cards load immediately with a clean Rose Noir placeholder fallback on `onError`.
