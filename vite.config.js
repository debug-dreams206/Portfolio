import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If deploying to GitHub Pages at https://<user>.github.io/<repo>/,
// set base to "/<repo>/". For Vercel or a custom domain, use "/".
export default defineConfig({
  plugins: [react()],
  base: "/portfolio/",
});
