import { test, expect } from '../fixtures/index.js';
import { urls, messages, product1, product3 } from '../test-data/index.js';

test.describe('US-08 Complete the order', { tag: ['@US-08', '@checkout-complete'] }, () => {
  test.beforeEach(async ({ session }) => {
    await session.openProducts();
  });

  test.describe('Checkout step two is open', () => {
    test.beforeEach(async ({ shop }) => {
      await shop.openOverview([product1]);
    });

    test('TC-077 Finish opens the Checkout complete page', { tag: ['@smoke', '@high'] }, async ({ page, checkoutOverviewPage }) => {
      await checkoutOverviewPage.clickFinish();

      await expect(page).toHaveURL(urls.checkoutComplete);
    });

    test('TC-078 Confirmation title and dispatch text are shown', { tag: ['@medium'] }, async ({ checkoutOverviewPage, checkoutCompletePage }) => {
      await checkoutOverviewPage.clickFinish();

      await expect.soft(checkoutCompletePage.header).toHaveText(messages.checkoutComplete.header);
      await expect.soft(checkoutCompletePage.completeText).toHaveText(messages.checkoutComplete.text);
    });

    test('TC-079a Cart badge is hidden after the order', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage, checkoutCompletePage, header }) => {
      await checkoutOverviewPage.clickFinish();
      await expect(checkoutCompletePage.header).toBeVisible();

      await expect(header.cartBadge).toBeHidden();
    });

    test('TC-079b Cart is empty after the order', { tag: ['@smoke', '@high'] }, async ({ page, checkoutOverviewPage, header, cartPage }) => {
      await checkoutOverviewPage.clickFinish();
      await page.waitForURL(`**${urls.checkoutComplete}`);
      await header.openCart();

      await expect(page).toHaveURL(urls.cart);
      await expect(cartPage.items).toHaveCount(0);
    });
  });

  test.describe('an order has just been completed', () => {
    test.beforeEach(async ({ shop }) => {
      await shop.completeOrder([product1]);
    });

    test('TC-080 Cart stays empty after reload on Checkout complete', { tag: ['@edge', '@medium'] }, async ({ page, shop, cartPage }) => {
      await page.reload();
      await shop.openCart();

      await expect(cartPage.items).toHaveCount(0);
    });

    test('TC-081a Back from Checkout complete shows no products', { tag: ['@edge', '@medium'] }, async ({ page, checkoutOverviewPage }) => {
      await page.goBack();

      await expect(page).toHaveURL(urls.checkoutOverview);
      await expect(checkoutOverviewPage.items).toHaveCount(0);
    });

    test('TC-081b Back from Checkout complete shows zero totals', { tag: ['@edge', '@medium'] }, async ({ page, checkoutOverviewPage }) => {
      await page.goBack();

      await expect.soft(checkoutOverviewPage.itemTotal).toHaveText(messages.overview.emptyItemTotal);
      await expect.soft(checkoutOverviewPage.tax).toHaveText(messages.overview.emptyTax);
      await expect.soft(checkoutOverviewPage.total).toHaveText(messages.overview.emptyTotal);
    });

    test('TC-082 New order after a finished order has only the new products', { tag: ['@alternative', '@high'] }, async ({ page, checkoutCompletePage, productsPage, shop, cartPage }) => {
      await checkoutCompletePage.clickBackHome();
      await page.waitForURL(`**${urls.products}`);
      await productsPage.addToCart(product3.name);
      await shop.openCart();

      await expect(cartPage.itemNames).toHaveText([product3.name]);
    });

    test('TC-083 Back Home returns to the Products page', { tag: ['@medium'] }, async ({ page, checkoutCompletePage }) => {
      await checkoutCompletePage.clickBackHome();

      await expect(page).toHaveURL(urls.products);
    });
  });
});
