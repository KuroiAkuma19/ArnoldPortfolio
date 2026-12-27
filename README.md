# Arnold's macOS Portfolio (`ArnoldPortfolio`)

An interactive **macOS-inspired developer portfolio** built with **React 19**, **Three.js**, **GSAP**, **Zustand**, and **Tailwind CSS v4** — featuring a real-time procedural **3D Wizarding Castle** scene (day & night), draggable/resizable windows, live GitHub project syncing, an interactive Terminal, and a **role-tailored Resume Matcher** across 7 customized resumes.

<p>
  <a href="https://kuroiakuma19.github.io/ArnoldPortfolio/">
    <img src="https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Three.js-0.184-000000?style=flat-square&logo=three.js&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Zustand-5-443E38?style=flat-square" alt="Zustand" />
  <img src="https://img.shields.io/badge/GSAP-3-88CE02?style=flat-square&logo=greensock&logoColor=black" alt="GSAP" />
</p>

**Live Site:** [kuroiakuma19.github.io/ArnoldPortfolio](https://kuroiakuma19.github.io/ArnoldPortfolio/)

---

## Features

- **Real-Time 3D Wizarding Castle Scene (`Three.js`):** Procedural low-poly cliffside gothic castle, arched stone viaduct bridge, pine cliffs, snow-capped highland mountains, shimmering animated lake, and floating golden lanterns — with smooth mouse camera parallax and automatic **Day & Night** lighting.
- **macOS Window Manager (`Zustand` + `GSAP`):** Draggable and resizable windows with traffic-light controls (close, minimize, maximize/restore), double-click titlebar maximize, dynamic `z-index` stacking, and `prefers-reduced-motion` support.
- **Magnifying Dock & Top Menu Bar:** Floating dock with cursor-proximity magnification, tooltips, and open/active indicator dots. Menu bar includes quick launchers, **Dark/Light toggle**, **Reset Layout**, and live clock.
- **Desktop Folders & Live GitHub Sync:** Finder and desktop folders read the repositories shown on the public GitHub profile every minute while the page is visible. Public repositories refresh every 10 minutes; the Refresh button updates both. If a pin sync fails, the last successful pins remain visible for the current session. On the first failure, the Finder shows an unavailable message.
- **Interactive Apps:**
  - **Finder — Projects:** Browse *Pinned on GitHub*, *All GitHub Repos*, *Web & 3D*, *Mobile / Kotlin*, and *Python / Java* with search, grid/list toggle, and detailed project views.
  - **About Arnold:** Profile card, education, goals, interests, bio, and categorized skills.
  - **Terminal:** Functional CLI supporting `help`, `whoami`, `about`, `skills`, `projects`, `socials`, `open <app>`, `resume [role]`, `theme`, `neofetch`, `ls`, `cat`, `date`, and `clear` (with arrow-key history).
  - **Role-Tailored Resume Matcher:** Includes **7 customized resumes** (*AI & LLM*, *Data Analyst*, *Frontend*, *Full-Stack*, *Product*, *Security & QA*, *General SWE*). Enter a target role (or click a chip) to instantly display and **Print / Save PDF** the best match.
  - **Mail / Contact:** Direct email with one-click copy and links to GitHub, LinkedIn, and X.
- **Mobile Ready:** Uses `h-dvh`, full-screen app sheets on screens `< 768px`, and portrait-aware camera framing for the 3D castle scene.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | React 19 (`react`, `react-dom`) |
| 3D Graphics | Three.js (`three`) |
| State Management | Zustand (`zustand`) |
| Animations | GSAP (`gsap`) |
| Icons | Lucide React (`lucide-react`) + custom SVGs |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Build Tool | Vite 8 |
| Linting | ESLint 10 |
| Deployment | GitHub Pages (`gh-pages`) |

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm

### Installation & Local Development

```bash
git clone https://github.com/KuroiAkuma19/ArnoldPortfolio.git
cd ArnoldPortfolio

npm install
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173/ArnoldPortfolio/`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run deploy` | Build (`predeploy`) and publish `dist/` to GitHub Pages |

---

## Project Structure

```text
ArnoldPortfolio/
├── public/
│   └── favicon.svg                  # Custom shield-castle crest icon
├── server/
│   └── githubPins.js                # Server-side GitHub profile pins fetcher
├── worker/
│   └── index.js                     # Cloudflare Worker for live pins in production
├── src/
│   ├── components/
│   │   ├── apps/
│   │   │   ├── AboutApp.jsx         # Profile, bio, education & skills
│   │   │   ├── ContactApp.jsx       # Direct email (copy) & social links
│   │   │   ├── FinderApp.jsx        # GitHub-synced project explorer
│   │   │   ├── ResumeApp.jsx        # Role-tailored resume matcher & PDF print
│   │   │   └── TerminalApp.jsx      # Interactive CLI shell
│   │   ├── BrandIcons.jsx           # Crisp GitHub & LinkedIn SVG icons
│   │   ├── CastleScene3D.jsx        # Procedural Three.js 3D castle & lake
│   │   ├── DesktopIcons.jsx         # Pinned GitHub project folders
│   │   ├── Dock.jsx                 # Magnifying macOS-style dock
│   │   ├── MenuBar.jsx              # Top bar, theme toggle, reset & clock
│   │   ├── WallpaperLayer.jsx       # Sky gradient + lazy-loaded 3D castle
│   │   └── WindowFrame.jsx          # Draggable/resizable window chrome
│   ├── data/
│   │   ├── portfolio.js             # Profile and skills
│   │   └── resumes.js               # 7 role-tailored resumes & matcher logic
│   ├── hooks/
│   │   └── useGitHubSync.js         # Live GitHub pinned + all repos sync
│   ├── store/
│   │   └── useWindowStore.js        # Zustand window & theme state
│   ├── App.jsx                      # Main macOS desktop shell
│   ├── index.css                    # Tailwind CSS entry & print styles
│   └── main.jsx                     # React root entry point
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js                   # Base path set to "/ArnoldPortfolio/"
└── wrangler.jsonc                   # Cloudflare Worker config
```

---

## Deployment

### Live GitHub pins

The Vite development and preview servers expose `/ArnoldPortfolio/api/github-pins`. The endpoint reads the public GitHub profile on the server, where browser cross origin restrictions do not apply. Restart `npm run dev` after changing the Vite configuration.

GitHub Pages serves static files and cannot run this endpoint. For the deployed site, deploy the included Cloudflare Worker:

```bash
npx wrangler@4 login
npx wrangler@4 deploy
```

Set the Worker endpoint in `.env.production.local` before building or deploying, using the URL printed by Wrangler:

```dotenv
VITE_GITHUB_PINS_API=https://arnold-portfolio-pins.YOUR-SUBDOMAIN.workers.dev/api/github-pins
```

Then run `npm run deploy`. The Worker reads the public profile for `KuroiAkuma19` without a GitHub token. GitHub can still cache or rate limit profile requests; if GitHub changes its page markup, the endpoint may need updating.

### GitHub Pages

This project is preconfigured for **GitHub Pages** with `base: "/ArnoldPortfolio/"`:

```bash
npm run deploy
```

> **Note:** For a full-stack version of this portfolio with a Django REST API contact backend deployed on Vercel + Render, see [Personal_Portfolio](https://github.com/KuroiAkuma19/Personal_Portfolio).

---

## Author

**Arnold Wilson Fernandes** ([@KuroiAkuma19](https://github.com/KuroiAkuma19))  
[LinkedIn](https://www.linkedin.com/in/arnoldfernandes1945) · [X](https://x.com/__arnold__19) · [Email](mailto:arnoldfern.1945@gmail.com)
