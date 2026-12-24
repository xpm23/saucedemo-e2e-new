import { test, expect } from '../fixtures/index.js';
import { urls, messages, product1, product2, formatPrice, expectedTotals } from '../test-data/index.js';

const products = [product1, product2];

test.describe('US-07 Review the order summary', { tag: ['@US-07', '@checkout-overview'] }, () => {
  test.beforeEach(async ({ session }) => {
    await session.openProducts();
  });

  test.describe('one product in the cart', () => {
    const totals = expectedTotals([product1]);

    test.beforeEach(async ({ shop }) => {
      await shop.openOverview([product1]);
    });

    test('TC-073a Item total equals the price of the product', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.itemTotal).toHaveText(`Item total: ${formatPrice(product1.price)}`);
    });

    test('TC-073b Tax equals 8% of Item total for one product', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.tax).toHaveText(`Tax: ${formatPrice(totals.tax)}`);
    });

    test('TC-073c Total equals Item total + Tax for one product', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.total).toHaveText(`Total: ${formatPrice(totals.total)}`);
    });
  });

  test.describe('several products in the cart', () => {
    const totals = expectedTotals(products);

    test.beforeEach(async ({ shop }) => {
      await shop.openOverview(products);
    });

    test('TC-071 Overview lists the selected products', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.itemNames).toHaveText(products.map((product) => product.name));
    });

    test('TC-072 Overview shows Payment and Shipping Information', { tag: ['@medium'] }, async ({ checkoutOverviewPage }) => {
      await expect.soft(checkoutOverviewPage.paymentInfoLabel).toHaveText(messages.overview.paymentInfo);
      await expect.soft(checkoutOverviewPage.shippingInfoLabel).toHaveText(messages.overview.shippingInfo);
    });

    test('TC-074a Item total equals the sum of the product prices', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.itemTotal).toHaveText(`Item total: ${formatPrice(totals.itemTotal)}`);
    });

    test('TC-074b Tax equals 8% of Item total for several products', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.tax).toHaveText(`Tax: ${formatPrice(totals.tax)}`);
    });

    test('TC-074c Total equals Item total + Tax for several products', { tag: ['@smoke', '@high'] }, async ({ checkoutOverviewPage }) => {
      await expect(checkoutOverviewPage.total).toHaveText(`Total: ${formatPrice(totals.total)}`);
    });

    test('TC-075a Products stay the same after reload', { tag: ['@edge', '@medium'] }, async ({ page, checkoutOverviewPage }) => {
      await page.reload();

      await expect(checkoutOverviewPage.itemNames).toHaveText(products.map((product) => product.name));
    });

    test('TC-075b Totals stay the same after reload', { tag: ['@edge', '@medium'] }, async ({ page, checkoutOverviewPage }) => {
      await page.reload();

      await expect.soft(checkoutOverviewPage.itemTotal).toHaveText(`Item total: ${formatPrice(totals.itemTotal)}`);
      await expect.soft(checkoutOverviewPage.tax).toHaveText(`Tax: ${formatPrice(totals.tax)}`);
      await expect.soft(checkoutOverviewPage.total).toHaveText(`Total: ${formatPrice(totals.total)}`);
    });

    test('TC-076 Cancel returns to the Products page', { tag: ['@alternative', '@medium'] }, async ({ page, checkoutOverviewPage }) => {
      await checkoutOverviewPage.clickCancel();

      await expect(page).toHaveURL(urls.products);
    });
  });
});
