# Mind Connect – React frontend

Frontend for "Mind Connect – An Online Platform for Emotional Support and Psychological Consultation".
Built with React 18 and Vite. Backend (ASP.NET Core Web API + SQL Server) is not included.

## Run

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/

## Structure

    src/
      main.jsx               entry point
      App.jsx                page: hero, provider search, how it works, safety notice
      data.js                sample providers and moods (replace with API calls)
      components/Card.jsx    provider card
      components/BookModal.jsx  slot picker and booking confirmation
      styles.css             design tokens (light/dark) and styles

## Connecting the backend

`vite.config.js` proxies `/api` to `https://localhost:7000`; change the port to match your ASP.NET Core project.
Replace `PROVIDERS` in `src/data.js` with a `fetch("/api/providers")` call, and send bookings to `POST /api/bookings`.
# frontend
