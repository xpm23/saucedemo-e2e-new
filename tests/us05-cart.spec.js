import { test, expect } from '../fixtures/index.js';
import { urls, product1, product2, formatPrice } from '../test-data/index.js';

const products = [product1, product2];
const productNames = products.map((product) => product.name);

test.describe('US-05 View my cart', { tag: ['@US-05', '@cart'] }, () => {
  test.beforeEach(async ({ session }) => {
    await session.openProducts();
  });

  test.describe('several products in the cart', () => {
    test.beforeEach(async ({ shop }) => {
      await shop.addProducts(products);
    });

    test('TC-046a Cart lists all selected products by name', { tag: ['@smoke', '@high'] }, async ({ header, cartPage }) => {
      await header.openCart();

      await expect(cartPage.itemNames).toHaveText(productNames);
    });

    test('TC-046b Each cart product shows the same price as on the Products page', { tag: ['@smoke', '@high'] }, async ({ header, cartPage }) => {
      await header.openCart();

      for (const product of products) {
        await expect.soft(cartPage.item(product.name).price).toHaveText(formatPrice(product.price));
      }
    });

    test('TC-047 Cart shows the quantity of each product', { tag: ['@medium'] }, async ({ header, cartPage }) => {
      await header.openCart();

      // Each product can be added only once (US-09), so the quantity is 1.
      for (const product of products) {
        await expect.soft(cartPage.item(product.name).quantity).toHaveText('1');
      }
    });

    test('TC-049 Cart items stay the same after reload', { tag: ['@edge', '@medium'] }, async ({ page, shop, cartPage }) => {
      await shop.openCart();

      await page.reload();

      await expect(cartPage.itemNames).toHaveText(productNames);
    });

    test('TC-050 Cart items stay the same after Back from Checkout step one', { tag: ['@edge', '@medium'] }, async ({ page, shop, cartPage }) => {
      await shop.openCart();

      await cartPage.clickCheckout();
      await page.waitForURL(`**${urls.checkoutInfo}`);
      await page.goBack();

      await expect(cartPage.itemNames).toHaveText(productNames);
    });

    test('TC-051a Continue Shopping opens the Products page', { tag: ['@medium'] }, async ({ page, shop, cartPage }) => {
      await shop.openCart();

      await cartPage.clickContinueShopping();

      await expect(page).toHaveURL(urls.products);
    });

    test('TC-051b Continue Shopping keeps the cart badge count', { tag: ['@medium'] }, async ({ shop, cartPage, header }) => {
      await shop.openCart();

      await cartPage.clickContinueShopping();

      await expect(header.cartBadge).toHaveText(String(products.length));
    });

    test('TC-052 Checkout opens Checkout step one', { tag: ['@smoke', '@high'] }, async ({ page, shop, cartPage }) => {
      await shop.openCart();

      await cartPage.clickCheckout();

      await expect(page).toHaveURL(urls.checkoutInfo);
    });
  });

  test.describe('empty cart', () => {
    test('TC-048 Empty cart shows no items', { tag: ['@edge', '@medium'] }, async ({ header, cartPage }) => {
      await header.openCart();

      await expect(cartPage.items).toHaveCount(0);
    });

    test('TC-053 Checkout with an empty cart opens Checkout step one', { tag: ['@edge', '@medium'] }, async ({ page, shop, cartPage }) => {
      await shop.openCart();

      await cartPage.clickCheckout();

      await expect(page).toHaveURL(urls.checkoutInfo);
    });
  });
});
