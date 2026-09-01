import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js", // 👈 aquí cargas setupTests
    exclude: ["e2e/**", "node_modules/**", "dist/**"],
  },
  base: "/",
});
