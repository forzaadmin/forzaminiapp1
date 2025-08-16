# Forza Mini App (Ready-to-Run)

This is a complete Vite + React project for your patient-facing mini app.

## Quick Start
1. Install Node.js (https://nodejs.org/)
2. Unzip this folder.
3. In a terminal:
   ```bash
   cd forza-mini-app-full
   npm install
   npm run dev
   ```
4. Open the local link it prints (usually http://localhost:5173).

## Deploy (Vercel)
1. Create a Vercel account (https://vercel.com) and install the CLI (optional).
2. Push this folder to a GitHub repo OR use Vercel's "Import Project" and upload the folder.
3. Accept defaults; it will build and deploy automatically.

## Customize
- Update `src/App.jsx` for content/buttons.
- Add your **Patient Portal** URL to `PATIENT_PORTAL_URL` when ready.
- Replace icons in `public/icons/` with your branded PNGs (192x192, 512x512).
- The service worker & manifest are set up for installable PWA behavior.

## Notes
- This app **does not store PHI**. All sensitive interactions happen on IntakeQ.
- Tailwind is loaded via CDN in `index.html` for simplicity.
