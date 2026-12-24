import { test, expect } from '../fixtures/index.js';
import { urls, externalUrls, dynamicCatalogOptions, messages, knownBugs, allProducts, product1, product2, shippingInfo } from '../test-data/index.js';

const products = [product1, product2];
const productNames = products.map((product) => product.name);
const allAddToCart = allProducts.map(() => 'Add to cart');

test.describe('US-11 Use the side menu', { tag: ['@US-11', '@side-menu'] }, () => {
  test.beforeEach(async ({ session }) => {
    await session.openProducts();
  });

  test.describe('empty cart', () => {
    test('TC-101a Menu button opens the side menu', { tag: ['@medium'] }, async ({ header, sideMenu }) => {
      await header.openMenu();

      await expect(sideMenu.menu).toBeVisible();
    });

    test('TC-101b Side menu shows All Items, Dynamic Catalog, About, Logout and Reset App State', { tag: ['@medium'] }, async ({ header, sideMenu }) => {
      await header.openMenu();

      await expect(sideMenu.menuItems).toHaveText(messages.sideMenuItems);
    });

    test('TC-102 All Items opens the Products page', { tag: ['@medium'] }, async ({ page, shop, header, sideMenu }) => {
      await shop.openCart();

      await header.openMenu();
      await sideMenu.clickAllItems();

      await expect(page).toHaveURL(urls.products);
    });

    test('TC-103 About opens Sauce Labs in the same tab', { tag: ['@low'] }, async ({ page, header, sideMenu }) => {
      await header.openMenu();
      await sideMenu.clickAbout();

      await expect(page).toHaveURL(externalUrls.about);
    });

    for (const option of dynamicCatalogOptions) {
      test(`${option.id} Dynamic Catalog > ${option.name} opens the ${option.name} page`, { tag: ['@medium'] }, async ({ page, header, sideMenu }) => {
        await header.openMenu();
        await sideMenu.clickDynamicCatalog();
        await sideMenu.clickDynamicCatalogOption(option.name);

        await expect(page).toHaveURL(option.path);
      });
    }

    test('TC-111 X button closes the menu', { tag: ['@low'] }, async ({ header, sideMenu }) => {
      await header.openMenu();
      await expect(sideMenu.menu).toBeVisible();

      await sideMenu.close();

      await expect(sideMenu.menu).toBeHidden();
    });
  });

  test.describe('several products in the cart, Products page', () => {
    test.beforeEach(async ({ shop }) => {
      await shop.addProducts(products);
    });

    test('TC-104a Reset App State hides the cart badge', { tag: ['@smoke', '@high'] }, async ({ header, sideMenu }) => {
      await header.openMenu();
      await sideMenu.clickResetAppState();
      await sideMenu.close();

      await expect(header.cartBadge).toBeHidden();
    });

    test('TC-104b Reset App State sets every product button to Add to cart', { tag: ['@smoke', '@high'] }, async ({ header, sideMenu, productsPage }) => {
      test.fail(true, knownBugs['TC-104b']);
      await header.openMenu();
      await sideMenu.clickResetAppState();
      await sideMenu.close();

      await expect(productsPage.productButtons).toHaveText(allAddToCart);
    });

    test('TC-105a Reset App State keeps the user logged in', { tag: ['@smoke', '@high'] }, async ({ page, header, sideMenu }) => {
      await header.openMenu();
      await sideMenu.clickResetAppState();
      await header.openCart();

      await expect(page).toHaveURL(urls.cart);
    });

    test('TC-105b Reset App State empties the cart', { tag: ['@smoke', '@high'] }, async ({ page, header, sideMenu, cartPage }) => {
      await header.openMenu();
      await sideMenu.clickResetAppState();
      await header.openCart();
      await page.waitForURL(`**${urls.cart}`);

      await expect(cartPage.items).toHaveCount(0);
    });

    test('TC-109a Cart badge stays hidden after reload following Reset App State', { tag: ['@edge', '@medium'] }, async ({ page, header, sideMenu }) => {
      await header.openMenu();
      await sideMenu.clickResetAppState();

      await page.reload();

      await expect(header.cartBadge).toBeHidden();
    });

    test('TC-109b Product buttons show Add to cart after reload following Reset App State', { tag: ['@edge', '@medium'] }, async ({ page, header, sideMenu, productsPage }) => {
      await header.openMenu();
      await sideMenu.clickResetAppState();

      await page.reload();

      await expect(productsPage.productButtons).toHaveText(allAddToCart);
    });

    test('TC-110 Cart stays empty after Back following Reset App State', { tag: ['@edge', '@medium'] }, async ({ page, shop, cartPage, header, sideMenu }) => {
      await shop.openCart();
      await cartPage.clickContinueShopping();
      await page.waitForURL(`**${urls.products}`);

      await header.openMenu();
      await sideMenu.clickResetAppState();
      await page.goBack();

      await expect(page).toHaveURL(urls.cart);
      await expect(cartPage.items).toHaveCount(0);
    });
  });

  test.describe('several products in the cart, Cart page', () => {
    test.beforeEach(async ({ shop, header, sideMenu }) => {
      await shop.addProducts(products);
      await shop.openCart();
      await header.openMenu();
      await sideMenu.clickResetAppState();
      await sideMenu.close();
    });

    test('TC-106a Reset App State on the Cart page hides the badge', { tag: ['@alternative', '@medium'] }, async ({ header }) => {
      await expect(header.cartBadge).toBeHidden();
    });

    test('TC-106b Reset App State on the Cart page keeps the listed products', { tag: ['@alternative', '@medium'] }, async ({ cartPage }) => {
      await expect(cartPage.itemNames).toHaveText(productNames);
    });

    test('TC-107a Cart page shows no products after reload following Reset App State', { tag: ['@edge', '@medium'] }, async ({ page, cartPage }) => {
      await page.reload();

      await expect(cartPage.items).toHaveCount(0);
    });

    test('TC-107b Cart badge stays hidden after reload following Reset App State', { tag: ['@edge', '@medium'] }, async ({ page, header }) => {
      await page.reload();

      await expect(header.cartBadge).toBeHidden();
    });

    test('TC-108 Checkout after Reset App State on the Cart page still shows the listed products', { tag: ['@edge', '@medium'] }, async ({ page, cartPage, checkoutInfoPage, checkoutOverviewPage }) => {
      test.fail(true, knownBugs['TC-108']);
      await cartPage.clickCheckout();
      await checkoutInfoPage.submitForm(shippingInfo.valid);
      await page.waitForURL(`**${urls.checkoutOverview}`);

      await expect(checkoutOverviewPage.itemNames).toHaveText(productNames);
    });
  });
});
