# AI Creators Studio — VSL landing page

Single-goal bridge page (Uzbek): one red button → Telegram bot (`Aibilandaromad_bot`, `?start=a_visible`).
Vite + React + TypeScript. Import this repo into Lovable (New Project → Import from GitHub) to edit + deploy.

## Run locally
```
npm install
npm run dev      # http://localhost:8080
npm run build    # outputs to /dist
```

## Edit
- The whole page is `src/App.tsx` (styles are an inline scoped block at the top).
- The proof image is `public/aisha-hero.webp` — replace it (keep the filename) to swap the screenshot.
- The Telegram link + tracking tag is the `BOT` constant at the top of `src/App.tsx`.
