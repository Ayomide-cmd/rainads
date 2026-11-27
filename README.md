# RainAds website

React + TypeScript + Vite.

    npm install
    npm run dev        # local site
    npm run build      # production build in /dist

- **Copy:** everything written on the page lives in `src/content/site.ts`.
- **Colours, type, spacing:** `src/styles/tokens.css`.
- **Waitlist API:** `src/lib/waitlist.ts` (same endpoints the current site uses; set `VITE_API_URL` in `.env` to change the base URL).
