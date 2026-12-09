import { defineConfig } from "@playwright/test";

// Smoke suite against an already running production build (BASE_URL, default http://localhost:3200):
//   rm -rf .next/dev/types .next/types && npx next build
//   npx next start -p 3200 &
//   npx playwright test                       (compare)   ·   npx playwright test --update-snapshots (new baseline)
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 6,
  retries: 1, // the streamed-text demo runs on a timer; a retry tells timing from a real diff (reported as "flaky")
  reporter: [["line"]],
  snapshotPathTemplate: ".refactor-baseline/{projectName}/{arg}{ext}",
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:3200", reducedMotion: "reduce", deviceScaleFactor: 1 },
  expect: { toHaveScreenshot: { animations: "disabled", caret: "hide", maxDiffPixelRatio: 0.002 } },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 } } },
  ],
});
