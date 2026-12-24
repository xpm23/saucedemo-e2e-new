import { test, expect } from '../fixtures/index.js';
import { users, urls, messages, product1, product2, shippingInfo, directAccessPages } from '../test-data/index.js';

const loginRequired = messages.login.loginRequired;

// The 10-minute timeout is simulated by removing the session cookie (see test-data/session.js).
// TC-009 to TC-012 need a real 10-minute wait at an exact second, so they stay manual.
test.describe('US-02 Session ends after 10 minutes', { tag: ['@US-02', '@session-timeout'] }, () => {
  test.describe('after timeout', () => {
    test.beforeEach(async ({ session }) => {
      await session.openProducts();
    });

    test('TC-013 Cart items stay saved after the session ends', { tag: ['@alternative', '@high'] }, async ({ session, shop, header, loginPage, cartPage }) => {
      const products = [product1, product2];
      await shop.addProducts(products);
      await session.expire();

      await test.step('first click after timeout goes to login', async () => {
        await header.openCart();
        await loginPage.login(users.standard);
      });
      await shop.openCart();

      await expect(cartPage.itemNames).toHaveText(products.map((product) => product.name));
    });

    test('TC-014 First click after timeout to open /inventory.html goes to login', { tag: ['@validation', '@high'] }, async ({ session, shop, cartPage, loginPage }) => {
      await shop.openCart();
      await session.expire();

      await cartPage.clickContinueShopping();

      await expect(loginPage.errorMessage).toHaveText(loginRequired(urls.products));
    });

    test('TC-015 First click after timeout to open /checkout-step-one.html goes to login', { tag: ['@validation', '@high'] }, async ({ session, shop, cartPage, loginPage }) => {
      await shop.addProducts([product1]);
      await shop.openCart();
      await session.expire();

      await cartPage.clickCheckout();

      await expect(loginPage.errorMessage).toHaveText(loginRequired(urls.checkoutInfo));
    });

    test('TC-016 First click after timeout to open /checkout-step-two.html goes to login', { tag: ['@validation', '@high'] }, async ({ session, shop, checkoutInfoPage, loginPage }) => {
      await shop.openCheckoutInfo([product1]);
      await checkoutInfoPage.fillForm(shippingInfo.valid);
      await session.expire();

      await checkoutInfoPage.clickContinue();

      await expect(loginPage.errorMessage).toHaveText(loginRequired(urls.checkoutOverview));
    });

    test('TC-017 First click after timeout to open /checkout-complete.html goes to login', { tag: ['@validation', '@high'] }, async ({ session, shop, checkoutOverviewPage, loginPage }) => {
      await shop.openOverview([product1]);
      await session.expire();

      await checkoutOverviewPage.clickFinish();

      await expect(loginPage.errorMessage).toHaveText(loginRequired(urls.checkoutComplete));
    });

    // GIVEN: open each protected page, then the session times out.
    const reloadCases = [
      { id: 'TC-018', name: 'Products', path: urls.products, open: async () => {} },
      { id: 'TC-019', name: 'Cart', path: urls.cart, open: async ({ shop }) => shop.openCart() },
      { id: 'TC-020', name: 'Checkout step one', path: urls.checkoutInfo, open: async ({ shop }) => shop.openCheckoutInfo([product1]) },
      { id: 'TC-021', name: 'Checkout step two', path: urls.checkoutOverview, open: async ({ shop }) => shop.openOverview([product1]) },
      { id: 'TC-022', name: 'Checkout complete', path: urls.checkoutComplete, open: async ({ shop }) => shop.completeOrder([product1]) },
    ];

    for (const item of reloadCases) {
      test(`${item.id} Reload on ${item.name} after timeout goes to login`, { tag: ['@validation', '@high'] }, async ({ page, session, shop, loginPage }) => {
        await item.open({ shop });
        await session.expire();

        await page.reload();

        await expect(loginPage.errorMessage).toHaveText(loginRequired(item.path));
      });
    }

    // GIVEN: the user opened the page from the previous page, then the session times out.
    const backCases = [
      { id: 'TC-023', name: 'Cart', previousPath: urls.products, open: async ({ shop }) => shop.openCart() },
      { id: 'TC-024', name: 'Checkout step one', previousPath: urls.cart, open: async ({ shop }) => shop.openCheckoutInfo([product1]) },
      { id: 'TC-025', name: 'Checkout step two', previousPath: urls.checkoutInfo, open: async ({ shop }) => shop.openOverview([product1]) },
      { id: 'TC-026', name: 'Checkout complete', previousPath: urls.checkoutOverview, open: async ({ shop }) => shop.completeOrder([product1]) },
    ];

    for (const item of backCases) {
      test(`${item.id} Back from ${item.name} after timeout goes to login`, { tag: ['@validation', '@high'] }, async ({ page, session, shop, loginPage }) => {
        await item.open({ shop });
        await session.expire();

        await page.goBack();

        await expect(loginPage.errorMessage).toHaveText(loginRequired(item.previousPath));
      });
    }
  });

  test.describe('logged out', () => {
    // Start logged out: do not use the saved login session.
    test.use({ storageState: { cookies: [], origins: [] } });

    for (const item of directAccessPages) {
      test(`${item.id} Open ${item.path} directly while logged out`, { tag: ['@validation', '@high'] }, async ({ page, loginPage }) => {
        await page.goto(item.path);

        await expect(loginPage.errorMessage).toHaveText(loginRequired(item.path));
      });
    }
  });
});
