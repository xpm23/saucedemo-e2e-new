import { test, expect } from '../fixtures/index.js';
import { messages, allProducts, formatPrice } from '../test-data/index.js';

const sort = messages.sortOptions;
const namesAToZ = allProducts.map((item) => item.name).sort((a, b) => a.localeCompare(b));
// Prices only: two products have the same price, so their name order is not part of the check.
const pricesLowToHigh = allProducts.map((item) => item.price).sort((a, b) => a - b).map(formatPrice);

test.describe('US-03 View products', { tag: ['@US-03', '@products'] }, () => {
  test.beforeEach(async ({ session }) => {
    await session.openProducts();
  });

  test('TC-032 Each product shows its name, description, price and image', { tag: ['@smoke', '@high'] }, async ({ productsPage }) => {
    await expect(productsPage.items).toHaveCount(allProducts.length);
    for (const product of allProducts) {
      const item = productsPage.item(product.name);
      await expect.soft(item.name).toBeVisible();
      await expect.soft(item.description).not.toBeEmpty();
      await expect.soft(item.price).toHaveText(formatPrice(product.price));
      await expect.soft(item.image).toBeVisible();
    }
  });

  test('TC-033a Sort dropdown has Name (A to Z) selected by default', { tag: ['@medium'] }, async ({ productsPage }) => {
    await expect(productsPage.activeSortOption).toHaveText(sort.nameAsc);
  });

  test('TC-033b Sort dropdown shows the four sort options', { tag: ['@medium'] }, async ({ productsPage }) => {
    await expect(productsPage.sortOptions).toHaveText([sort.nameAsc, sort.nameDesc, sort.priceAsc, sort.priceDesc]);
  });

  test('TC-034 Products are in A to Z order by default', { tag: ['@medium'] }, async ({ productsPage }) => {
    await expect(productsPage.itemNames).toHaveText(namesAToZ);
  });

  test('TC-035 Sort by Name (Z to A)', { tag: ['@alternative', '@medium'] }, async ({ productsPage }) => {
    await productsPage.sortBy(sort.nameDesc);

    await expect(productsPage.itemNames).toHaveText([...namesAToZ].reverse());
  });

  test('TC-036 Sort by Name (A to Z) after another sort', { tag: ['@alternative', '@medium'] }, async ({ productsPage }) => {
    await productsPage.sortBy(sort.nameDesc);

    await productsPage.sortBy(sort.nameAsc);

    await expect(productsPage.itemNames).toHaveText(namesAToZ);
  });

  test('TC-037 Sort by Price (low to high)', { tag: ['@alternative', '@medium'] }, async ({ productsPage }) => {
    await productsPage.sortBy(sort.priceAsc);

    await expect(productsPage.itemPrices).toHaveText(pricesLowToHigh);
  });

  test('TC-038 Sort by Price (high to low)', { tag: ['@alternative', '@medium'] }, async ({ productsPage }) => {
    await productsPage.sortBy(sort.priceDesc);

    await expect(productsPage.itemPrices).toHaveText([...pricesLowToHigh].reverse());
  });
});
