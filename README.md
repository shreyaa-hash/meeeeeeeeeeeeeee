# Shreya Guptaa - Developer Portfolio

A personal portfolio built to bring together my work in **full-stack development, AI/ML, and Generative AI**. Designed with an editorial Rose Noir visual identity, expressive typography, interactive motion, and a responsive experience.

<p align="center">
  <a href="https://meeeeeeeeeeeeeee.vercel.app/">
    <img src="https://img.shields.io/badge/Live-View%20Portfolio-B87591?style=for-the-badge&logo=vercel&logoColor=white" alt="View live portfolio" />
  </a>
  <a href="https://github.com/shreyaa-hash/portfolioo">
    <img src="https://img.shields.io/badge/GitHub-Portfolio-171416?style=for-the-badge&logo=github&logoColor=F7F1ED" alt="GitHub repository" />
  </a>
  <img src="https://img.shields.io/badge/React-19-171416?style=for-the-badge&logo=react&logoColor=B87591" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-171416?style=for-the-badge&logo=typescript&logoColor=B87591" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-171416?style=for-the-badge&logo=vite&logoColor=B87591" alt="Vite" />
</p>

## About

Hey, I'm **Shreya Gupta**, a third-year B.Tech Computer Science & Engineering (IoT) student at **NIET Greater Noida**, graduating in 2028.

I'm interested in building useful, polished digital products by combining frontend experiences, backend systems, and AI capabilities. I also enjoy strengthening my problem-solving skills through Data Structures and Algorithms.

## Portfolio highlights

- **Interactive hero experience** with a portrait-led introduction and scroll-based visual storytelling.
- **Projects showcase** featuring pinned GitHub repositories, project previews, and links to explore the work.
- **Interactive skills universe** presenting technologies across development, databases, AI/ML, and Generative AI.
- **About & education** section covering my background, interests, and development journey.
- **Contact section** with available contact channels and an inquiry interface.
- **NYRA — portfolio assistant**, a conversational guide to my profile, skills, education, and pinned GitHub projects. NYRA supports a knowledge-based fallback and an optional Gemini-powered API mode.
- **Responsive navigation and motion**, including smooth scrolling, section-aware navigation, and reduced-motion support.

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React, TypeScript, HTML, CSS |
| Build tooling | Vite |
| Motion & interaction | Motion, GSAP, ScrollTrigger, Lenis |
| Icons | Lucide React |
| Backend / API | Vercel serverless function (optional NYRA Gemini proxy) |
| AI integration | Google Gemini API (optional) |
| Developer tools | Git, GitHub, VS Code |

The skills section also includes technologies and areas I work with or explore, such as Java, Python, JavaScript, SQL, React, FastAPI, Spring Boot, MySQL, MongoDB, Machine Learning, Deep Learning, NLP, LLMs, RAG, and Generative AI.

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/shreyaa-hash/portfolioo.git
cd portfolioo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project checks and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## NYRA configuration (optional)

NYRA works in knowledge mode without an API key. To enable its optional Gemini-powered serverless mode, configure the environment variables supported by the project:

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_NYRA_API_URL` | Frontend | NYRA API endpoint, for example `/api/nyra` |
| `GEMINI_API_KEY` | Server only | Gemini API key used by the serverless function |
| `NYRA_GEMINI_MODEL` | Server only | Optional Gemini model override |

Start with `.env.example` for the available configuration. **Never expose `GEMINI_API_KEY` in a `VITE_*` variable or commit real secrets.**

## Project structure

```text
portfolioo/
├── api/                 # Optional serverless API for NYRA
├── public/              # Portrait, favicon, and project preview assets
├── src/
│   ├── components/      # Layout, motion, projects, skills, NYRA, and UI
│   ├── data/            # Portfolio content and typed datasets
│   ├── motion/          # Motion presets and smooth-scroll provider
│   ├── sections/        # Home, projects, skills, about, and contact
│   ├── services/        # NYRA and GitHub integrations
│   └── styles/          # Design tokens and global/component styles
├── .env.example
├── context.md           # Project architecture and implementation context
└── process.md           # Development phases and implementation notes
```

## Design & accessibility

The interface uses a **Rose Noir** palette with deep charcoal, muted rose accents, and warm light typography. The visual system pairs expressive display typography with clean sans-serif text and restrained technical details.

Motion is designed to remain usable: the experience respects the user's reduced-motion preference, and smooth scrolling is disabled when reduced motion is requested. Semantic navigation, keyboard interaction, and visible focus states are part of the implementation.

## Connect

- **Live portfolio:** [meeeeeeeeeeeeeee.vercel.app](https://meeeeeeeeeeeeeee.vercel.app/)
- **GitHub:** [@shreyaa-hash](https://github.com/shreyaa-hash)
- **Portfolio source:** [shreyaa-hash/portfolioo](https://github.com/shreyaa-hash/portfolioo)

---

<p align="center">Built with curiosity, code, and a little Rose Noir magic. ✦</p>
