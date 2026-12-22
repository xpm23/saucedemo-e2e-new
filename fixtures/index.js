import { test as base, expect } from '@playwright/test';
import fs from 'node:fs/promises';
import { PDFParse } from 'pdf-parse';
import {
  LoginPage,
  ProductsPage,
  CartPage,
  CheckoutInfoPage,
  CheckoutOverviewPage,
  CheckoutCompletePage,
  HeaderComponent,
  SideMenuComponent,
} from '../pages/index.js';
import { SESSION_COOKIE, shippingInfo, urls } from '../test-data/index.js';

export const test = base.extend({
  // Page object fixtures: create the object only. No navigation, no login.
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  productsPage: async ({ page }, use) => use(new ProductsPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInfoPage: async ({ page }, use) => use(new CheckoutInfoPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  checkoutCompletePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),
  header: async ({ page }, use) => use(new HeaderComponent(page)),
  sideMenu: async ({ page }, use) => use(new SideMenuComponent(page)),

  // Helper for GIVEN steps about the session. No assertions.
  session: async ({ page, context, loginPage, productsPage }, use) => {
    await use({
      /** Logs in on the login page and waits for the Products page. */
      async login(user) {
        await loginPage.goto();
        await loginPage.login(user);
        await page.waitForURL(`**${urls.products}`);
        await productsPage.sortDropdown.waitFor();
      },
      /** Opens the Products page with the saved login session (see tests/auth.setup.js). */
      async openProducts() {
        await page.goto(urls.products);
        await productsPage.sortDropdown.waitFor();
      },
      /** Simulates the 10-minute timeout: the session cookie is removed. */
      async expire() {
        await context.clearCookies({ name: SESSION_COOKIE });
      },
    });
  },

  // Helper for GIVEN steps about the cart and checkout. Starts on the Products page. No assertions.
  // Each step waits until the next page is rendered, so the next action never races the page load.
  shop: async ({ page, productsPage, header, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage }, use) => {
    const shop = {
      async addProducts(products) {
        for (const product of products) {
          await productsPage.addToCart(product.name);
        }
      },
      async openCart() {
        await header.openCart();
        await page.waitForURL(`**${urls.cart}`);
        await cartPage.checkoutButton.waitFor();
      },
      async openCheckoutInfo(products) {
        await shop.addProducts(products);
        await shop.openCart();
        await cartPage.clickCheckout();
        await page.waitForURL(`**${urls.checkoutInfo}`);
        await checkoutInfoPage.continueButton.waitFor();
      },
      async openOverview(products, info = shippingInfo.valid) {
        await shop.openCheckoutInfo(products);
        await checkoutInfoPage.submitForm(info);
        await page.waitForURL(`**${urls.checkoutOverview}`);
        await checkoutOverviewPage.finishButton.waitFor();
      },
      async completeOrder(products, info = shippingInfo.valid) {
        await shop.openOverview(products, info);
        await checkoutOverviewPage.clickFinish();
        await page.waitForURL(`**${urls.checkoutComplete}`);
        await checkoutCompletePage.backHomeButton.waitFor();
      },
    };
    await use(shop);
  },

  // Reads the text of a downloaded PDF.
  pdfReader: async ({}, use) => {
    await use({
      /** @param {import('@playwright/test').Download} download */
      async readText(download) {
        const parser = new PDFParse({ data: await fs.readFile(await download.path()) });
        try {
          return (await parser.getText()).text;
        } finally {
          await parser.destroy();
        }
      },
    });
  },
});

export { expect };
