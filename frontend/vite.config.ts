import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    // Local backend: `npm run dev` in ../backend (wrangler dev on port 8787)
    proxy: {
      "/api": { target: "http://localhost:8787", changeOrigin: false },
      "/health": { target: "http://localhost:8787" },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
}));
