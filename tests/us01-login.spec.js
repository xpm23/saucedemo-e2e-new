import { test, expect } from '../fixtures/index.js';
import { users, urls, invalidLogins } from '../test-data/index.js';

test.describe('US-01 Log in', { tag: ['@US-01','@login'] }, () => {
  // Start logged out: do not use the saved login session.
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-001 Log in with a valid username and password', { tag: ['@smoke', '@high'] }, async ({ page, loginPage }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(urls.products);
  });

  for (const item of invalidLogins) {
    test(`${item.id} ${item.title}`, { tag: item.tags }, async ({ loginPage }) => {
      await loginPage.login(item.user);

      await expect(loginPage.errorMessage).toHaveText(item.error);
    });
  }
});
