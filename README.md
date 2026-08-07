# ⚽ TikiTaka-Lab

> **Interactive Tactical Sandbox & AI Positional Analyst for Football Coaches**  
> *Plan, Analyze, Animate — Built with Next.js 14 App Router, Konva.js, Zustand, and Groq AI.*

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-tikitaka--lab.vercel.app-F7B538?style=for-the-badge)](https://tikitaka-lab.vercel.app)

---

## 📸 Screenshots

> *Screenshots coming soon after Vercel deployment.*

---

## 🌟 Key Features

1. **Interactive Regulation Football Pitch (105m x 68m)**
   - High-performance HTML5 canvas rendering via Konva.js with normalized (0–1) coordinates.
   - Smooth 11v11 player node dragging with jersey numbers and role indicators.
   - Pre-loaded formation presets (`4-3-3`, `4-4-2`, `3-4-3`, `4-2-3-1`, `3-5-2`).

2. **Tactical Arrow & Zone Drawing Engine**
   - **Tactical Arrows**: Vector pressing paths and player movement channels (`D` shortcut).
   - **Tactical Zones**: Highlight half-spaces, pressing triggers, and defensive blocks (`Z` shortcut).

3. **AI Positional Analyst (La Masia Engine)**
   - **Server-Only API Proxy**: Securely evaluates defensive line depth, midfield compactness, width balance, and half-space gaps via Groq (`llama-3.1-8b-instant`).
   - **Rule-Based Fallback**: Pure client-side heuristic engine if API key is missing or offline.

4. **Two-Phase Keyframe Tactical Animation**
   - **Build-up $\rightarrow$ Final Third**: Capture dual snapshots of your team's tactical shapes.
   - **60fps Interpolation**: Linear position interpolation (`requestAnimationFrame`) over 3s with speed controls (`0.5x`, `1x`, `2x`) and scrubbing.

5. **Client-Side Export & Session Save/Load**
   - **PDF Export**: Generate 2x resolution multi-page PDF tactical reports (`jsPDF` + `html2canvas`).
   - **JSON Save/Load**: Export and import complete tactical plans as lightweight JSON.
   - **Auto-Save Recovery**: Automatic `localStorage` session backup with recovery prompts.

6. **Undo / Redo & Toast Feedback**
   - Full history stack with up to 40 past states (`Ctrl+Z`, `Ctrl+Shift+Z`).
   - Accessible toast notification alerts for export, import, capture, and recovery events.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js `18.x` or later
- npm or pnpm

### 2. Installation
```bash
git clone https://github.com/Sherif42022028/tiki-taka.git
cd tiki-taka/tikitaka-lab
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the project root:
```env
GROQ_API_KEY=your_groq_api_key_here
```
*(If no API key is provided, TikiTaka-Lab automatically falls back to the local rule-based heuristic engine).*

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deployment Notes (Deploy to Vercel)

To deploy your own instance of TikiTaka-Lab on Vercel:

1. **Fork this repository** on GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. **Framework Preset**: Next.js (auto-detected).
4. **Environment Variables** (Optional for AI Analyst):
   - Key: `GROQ_API_KEY`
   - Value: `your_actual_groq_api_key`
   - Scope: Production + Preview
   - *Important*: Do **NOT** prefix with `NEXT_PUBLIC_` to keep your API key secure.
5. Click **Deploy**.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `D` | Toggle Draw Arrow Mode |
| `Z` | Toggle Draw Zone Mode |
| `Space` | Play / Pause Animation |
| `Ctrl + Z` / `Cmd + Z` | Undo Action |
| `Ctrl + Shift + Z` / `Ctrl + Y` | Redo Action |
| `Esc` | Cancel Drawing / Return to Select Mode |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **State Management**: Zustand
- **Canvas Rendering**: Konva.js & `react-konva`
- **Network Diagramming**: React Flow
- **Icons**: Lucide React
- **PDF & Screenshot Export**: `jsPDF` & `html2canvas`
- **AI API Integration**: Groq API (`llama-3.1-8b-instant`)

---

## 📜 License

MIT License © 2026 TikiTaka-Lab
