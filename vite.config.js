import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev server proxies /api to the ASP.NET Core backend (adjust the port to yours).
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { "/api": { target: "https://localhost:7000", secure: false } },
  },
});
