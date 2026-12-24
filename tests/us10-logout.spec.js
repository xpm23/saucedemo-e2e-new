import { test, expect } from '../fixtures/index.js';
import { users, urls, messages, product1, product2 } from '../test-data/index.js';

test.describe('US-10 Log out', { tag: ['@US-10','@logout'] }, () => {
  // Real login (not the saved session): the Back tests need the browser history
  // to start on the login page, like a real user.
  test.beforeEach(async ({ session }) => {
    await session.login(users.standard);
  });

  test('TC-094 Logout returns to the login page', { tag: ['@smoke', '@high'] }, async ({ page, header, sideMenu }) => {
    await header.openMenu();
    await sideMenu.clickLogout();

    await expect(page).toHaveURL(urls.login);
  });

  // GIVEN: open each protected page before logout.
  const backCases = [
    { id: 'TC-095', name: 'Products', path: urls.products, open: async () => {} },
    { id: 'TC-096', name: 'Cart', path: urls.cart, open: async ({ shop }) => shop.openCart() },
    { id: 'TC-097', name: 'Checkout step one', path: urls.checkoutInfo, open: async ({ shop }) => shop.openCheckoutInfo([product1]) },
    { id: 'TC-098', name: 'Checkout step two', path: urls.checkoutOverview, open: async ({ shop }) => shop.openOverview([product1]) },
    { id: 'TC-099', name: 'Checkout complete', path: urls.checkoutComplete, open: async ({ shop }) => shop.completeOrder([product1]) },
  ];

  for (const item of backCases) {
    test(`${item.id} Back after logout from ${item.name} does not show the page`, { tag: ['@validation', '@high'] }, async ({ page, shop, header, sideMenu, loginPage }) => {
      await item.open({ shop });
      await header.openMenu();
      await sideMenu.clickLogout();
      await page.waitForURL(urls.login);

      await page.goBack();

      await expect(loginPage.errorMessage).toHaveText(messages.login.loginRequired(item.path));
    });
  }

  test('TC-100 Cart items are kept after logout and new login', { tag: ['@alternative', '@high'] }, async ({ page, shop, header, sideMenu, loginPage, cartPage }) => {
    const products = [product1, product2];
    await shop.addProducts(products);

    await header.openMenu();
    await sideMenu.clickLogout();
    await loginPage.login(users.standard);
    await page.waitForURL(`**${urls.products}`);
    await shop.openCart();

    await expect(cartPage.itemNames).toHaveText(products.map((product) => product.name));
  });
});
