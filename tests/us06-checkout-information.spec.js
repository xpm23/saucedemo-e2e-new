import { test, expect } from '../fixtures/index.js';
import { urls, product1, shippingInfo, invalidShippingInfo, acceptedShippingInfo, knownBugs } from '../test-data/index.js';

test.describe('US-06 Enter shipping information', { tag: ['@US-06', '@checkout-information'] }, () => {
  test.beforeEach(async ({ session, shop }) => {
    await session.openProducts();
    await shop.openCheckoutInfo([product1]);
  });

  test('TC-054 Continue with all fields filled opens Checkout step two', { tag: ['@smoke', '@high'] }, async ({ page, checkoutInfoPage }) => {
    await checkoutInfoPage.submitForm(shippingInfo.valid);

    await expect(page).toHaveURL(urls.checkoutOverview);
  });

  for (const item of invalidShippingInfo) {
    test(`${item.id} ${item.title}`, { tag: item.tags }, async ({ checkoutInfoPage }) => {
      test.fail(item.id in knownBugs, knownBugs[item.id]);
      await checkoutInfoPage.submitForm(item.info);

      await expect(checkoutInfoPage.errorMessage).toHaveText(item.error);
    });
  }

  for (const item of acceptedShippingInfo) {
    test(`${item.id} ${item.title}`, { tag: item.tags }, async ({ page, checkoutInfoPage }) => {
      await checkoutInfoPage.submitForm(item.info);

      await expect(page).toHaveURL(urls.checkoutOverview);
    });
  }

  test('TC-068 Fields are reset after Back from Checkout step two', { tag: ['@edge', '@medium'] }, async ({ page, checkoutInfoPage }) => {
    test.fail(true, knownBugs['TC-068']);
    await checkoutInfoPage.submitForm(shippingInfo.valid);
    await page.waitForURL(`**${urls.checkoutOverview}`);

    await page.goBack();

    await expect.soft(checkoutInfoPage.firstNameInput).toHaveValue('');
    await expect.soft(checkoutInfoPage.lastNameInput).toHaveValue('');
    await expect.soft(checkoutInfoPage.postalCodeInput).toHaveValue('');
  });

  test('TC-069 Fields are cleared after reload on Checkout step one', { tag: ['@edge', '@medium'] }, async ({ page, checkoutInfoPage }) => {
    await checkoutInfoPage.fillForm(shippingInfo.valid);

    await page.reload();

    await expect.soft(checkoutInfoPage.firstNameInput).toHaveValue('');
    await expect.soft(checkoutInfoPage.lastNameInput).toHaveValue('');
    await expect.soft(checkoutInfoPage.postalCodeInput).toHaveValue('');
  });

  test('TC-070 Cancel returns to the Cart', { tag: ['@alternative', '@medium'] }, async ({ page, checkoutInfoPage }) => {
    await checkoutInfoPage.clickCancel();

    await expect(page).toHaveURL(urls.cart);
  });
});
