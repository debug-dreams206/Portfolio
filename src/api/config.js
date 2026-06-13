// Base URL for the backend API.
// In development, Vite proxies /api -> http://localhost:5000 (see vite.config.js if you add a proxy)
// or you can set VITE_API_URL directly.
//
// In production (after deploying the backend to Render), set:
//   VITE_API_URL=https://your-backend.onrender.com
// as an environment variable in your hosting provider (Vercel/GitHub Pages build step).

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
