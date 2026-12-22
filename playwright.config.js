import { defineConfig, devices } from '@playwright/test';
import fs from 'node:fs';
import { AUTH_FILE } from './test-data/session.js';

// Load .env when the file exists (in CI the values come from secrets).
if (fs.existsSync('.env')) process.loadEnvFile();

const required = ['BASE_URL', 'STANDARD_USER', 'LOCKED_USER', 'USER_PASSWORD'];
const missing = required.filter((name) => !process.env[name]);
if (missing.length) {
  throw new Error(`Missing environment variables: ${missing.join(', ')}. Copy .env.example to .env and fill in the values.`);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.SPRINT
    ? [['html'], ['json', { outputFile: `reports/${process.env.SPRINT}/results.json` }]]
    : 'html',
  use: {
    baseURL: process.env.BASE_URL,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    // Logs in once and saves the session to AUTH_FILE.
    { name: 'setup', testMatch: /.*\.setup\.js/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
