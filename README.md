# Atia Sanjida — Engineering, AI & Cybersecurity Portfolio

Personal engineering portfolio of **Atia Sanjida (Oishi)** (`@AtiaAbk`), B.Sc. student in Information & Communication Engineering at **Bangladesh Army University of Engineering & Technology (BAUET)**.

Built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**, **Motion for React**, and **Lucide Icons**, with project descriptions, metrics, and authentic visual assets collected and verified directly from [`github.com/AtiaAbk`](https://github.com/AtiaAbk).

---

## Key Highlights

- **Premium Dark Engineering Design**: Art-directed `#0B1020` / `#11182A` / `#182238` midnight-indigo palette with `Manrope` headings and `Inter` body typography.
- **Authentic Portrait & CV Integration**: Uses Atia Sanjida's real portrait (`/images/atia-profile.webp`) and direct CV download (`/cv/Atia_Sanjida_CV.pdf`).
- **GitHub-First Verified Project Showcase**:
  - **ACCESS** (`AtiaAbk/ACCESS`) — Authentic desktop GUI screenshot & banner
  - **ALAM-CAFE** (`AtiaAbk/ALAM-CAFE`, Live on Cloudflare Workers) — Team project clearly crediting Atia's homepage UI/UX design & security hardening contributions
  - **2x12 Spark: Birth of 36 July** (`AtiaAbk/2x12-Spark--Birth-of-36-july`) — 8 authentic libGDX/LWJGL3 3D runtime screenshots
  - **Real-Time Vehicle Tracking System** (`AtiaAbk/Vehicle-Tracking-System`) — YOLOv8s + OpenCV + Firebase pipeline schematic
  - **E-Commerce Customer Analysis** (`AtiaAbk/Ecommerce-customer-analysis`) — 4 authentic Seaborn/Matplotlib plots extracted directly from `Ecommerce project.ipynb`
  - **Queflow** (`AtiaAbk/Queflow-app`) — Verified Streamlit + SQLite deadline-aware task scheduler
  - Plus **SparkVision (UE 5.8)**, **MacGuard**, **Health-Care-Bot**, and **Learning-Linux (★5)**
- **Centralized Certificates Registry**: `src/data/certificates.ts` cleanly separates **Completed Certifications** and **Currently Learning** programs.
- **Server-Cached GitHub Integration**: `/api/github` route with 15-minute server caching, rate-limit resilience, zero client-side token exposure, and static-hosting fallback.

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## Verification & Production Build

```bash
# TypeScript static validation
npm run lint

# Data, asset integrity, and security verification tests
npm test

# Standard Next.js production build (with /api/github server route)
npm run build
```

---

## Cloudflare Pages Deployment (`https://atiaoishi.pages.dev`)

To generate a static export (`out/`) ready for **Cloudflare Pages** (`public/_headers` security headers included automatically):

```bash
npm run build:pages
```

- **Build command**: `npm run build:pages`
- **Build output directory**: `out`
- **Environment variable**: `NODE_VERSION = 22` (optional `GITHUB_TOKEN` only if deploying with a Node/Edge server runtime).
