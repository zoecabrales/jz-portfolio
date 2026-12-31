import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    // Vite's default leaves out iPhones that stop at iOS 15. Browsers from
    // before :is() would get a stand-in that overrides the heading styles.
    target: ["chrome94", "edge94", "firefox93", "safari15"],
    sourcemap: true,
  },
  test: {
    include: ["src/**/*.test.{js,jsx}"],
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
  },
});
