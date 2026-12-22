import { test as setup, expect } from '../fixtures/index.js';
import { users, urls, AUTH_FILE } from '../test-data/index.js';

// Logs in once and saves the session. The chromium project loads it before each test.
setup('log in as standard user', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard);
  await expect(page).toHaveURL(urls.products);
  await page.context().storageState({ path: AUTH_FILE });
});
