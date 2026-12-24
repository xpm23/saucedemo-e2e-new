import { test, expect } from '../fixtures/index.js';
import { product1, product2, product3 } from '../test-data/index.js';

test.describe('US-04 Add and remove items from the cart', { tag: ['@US-04', '@add-to-cart'] }, () => {
  test.beforeEach(async ({ session }) => {
    await session.openProducts();
  });

  test.describe('empty cart', () => {
    test('TC-039a Add one product changes its button to Remove', { tag: ['@smoke', '@high'] }, async ({ productsPage }) => {
      await productsPage.addToCart(product1.name);

      await expect(productsPage.item(product1.name).removeButton).toBeVisible();
    });

    test('TC-039b Add one product shows badge 1', { tag: ['@smoke', '@high'] }, async ({ productsPage, header }) => {
      await productsPage.addToCart(product1.name);

      await expect(header.cartBadge).toHaveText('1');
    });

    test('TC-040 Add several products raises badge by 1 each time', { tag: ['@smoke', '@high'] }, async ({ productsPage, header }) => {
      const products = [product1, product2, product3];
      for (const [index, product] of products.entries()) {
        await test.step(`add ${product.name}`, async () => {
          await productsPage.addToCart(product.name);
          await expect(header.cartBadge).toHaveText(String(index + 1));
        });
      }
    });

    test('TC-043 No badge after login with an empty cart', { tag: ['@edge', '@low'] }, async ({ header }) => {
      await expect(header.cartLink).toBeVisible();
      await expect(header.cartBadge).toBeHidden();
    });
  });

  test.describe('only one product in the cart', () => {
    test.beforeEach(async ({ shop, productsPage }) => {
      await shop.addProducts([product1]);
      await productsPage.removeFromCart(product1.name);
    });

    test('TC-042a Remove the only product hides the badge', { tag: ['@edge', '@medium'] }, async ({ header }) => {
      await expect(header.cartBadge).toBeHidden();
    });

    test('TC-042b Remove the only product keeps the cart icon', { tag: ['@edge', '@medium'] }, async ({ header }) => {
      await expect(header.cartLink).toBeVisible();
    });
  });

  test.describe('several products in the cart', () => {
    const products = [product1, product2];

    test.beforeEach(async ({ shop }) => {
      await shop.addProducts(products);
    });

    test('TC-041a Remove one of several products changes its button to Add to cart', { tag: ['@smoke', '@high'] }, async ({ productsPage }) => {
      await productsPage.removeFromCart(product1.name);

      await expect(productsPage.item(product1.name).addToCartButton).toBeVisible();
    });

    test('TC-041b Remove one of several products lowers the badge by 1', { tag: ['@smoke', '@high'] }, async ({ productsPage, header }) => {
      await productsPage.removeFromCart(product1.name);

      await expect(header.cartBadge).toHaveText(String(products.length - 1));
    });

    test('TC-044a Badge stays the same after reload', { tag: ['@edge', '@medium'] }, async ({ page, header }) => {
      await page.reload();

      await expect(header.cartBadge).toHaveText(String(products.length));
    });

    test('TC-044b Remove buttons stay the same after reload', { tag: ['@edge', '@medium'] }, async ({ page, productsPage }) => {
      await page.reload();

      for (const product of products) {
        await expect.soft(productsPage.item(product.name).removeButton).toBeVisible();
      }
    });

    test('TC-045a Badge stays the same after Back navigation', { tag: ['@edge', '@medium'] }, async ({ page, shop, header }) => {
      await shop.openCart();
      await page.goBack();

      await expect(header.cartBadge).toHaveText(String(products.length));
    });

    test('TC-045b Remove buttons stay the same after Back navigation', { tag: ['@edge', '@medium'] }, async ({ page, shop, productsPage }) => {
      await shop.openCart();
      await page.goBack();

      for (const product of products) {
        await expect.soft(productsPage.item(product.name).removeButton).toBeVisible();
      }
    });
  });
});
