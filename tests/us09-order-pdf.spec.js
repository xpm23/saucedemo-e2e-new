import { test, expect } from '../fixtures/index.js';
import { messages, knownBugs, product1, product2, shippingInfo, formatPrice, expectedTotals, pdfTime, pdfFileNamePattern } from '../test-data/index.js';

const products = [product1, product2];
const totals = expectedTotals(products);
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The device time zone is UTC+7 for all PDF tests (US-09).
test.use({ timezoneId: pdfTime.timezoneId });

test.describe('US-09 Generate a PDF of my order', { tag: ['@US-09', '@order-pdf'] }, () => {
  test.beforeEach(async ({ page, session }) => {
    // Fake clock, started at the real time, so tests can later set a fixed order time.
    await page.clock.install();
    await session.openProducts();
  });

  test('TC-085 Generate PDF order option is hidden before the order is complete', { tag: ['@validation', '@medium'] }, async ({ shop, checkoutOverviewPage, checkoutCompletePage }) => {
    await shop.openOverview([product1]);

    await expect(checkoutOverviewPage.finishButton).toBeVisible();
    await expect(checkoutCompletePage.generatePdfButton).toBeHidden();
  });

  test.describe('an order has just been completed with several products', () => {
    test.beforeEach(async ({ shop }) => {
      await shop.completeOrder(products, shippingInfo.valid);
    });

    test('TC-084 Generate PDF order option is shown after the order', { tag: ['@medium'] }, async ({ checkoutCompletePage }) => {
      await expect(checkoutCompletePage.generatePdfButton).toBeVisible();
    });

    test('TC-086 Clicking Generate PDF order downloads a PDF', { tag: ['@medium'] }, async ({ checkoutCompletePage }) => {
      const download = await checkoutCompletePage.generatePdf();

      expect(download.suggestedFilename()).toMatch(pdfFileNamePattern);
    });

    test('TC-087 PDF layout: header, item columns and thank-you line', { tag: ['@low'] }, async ({ checkoutCompletePage, pdfReader }) => {
      test.fail(true, knownBugs['TC-087']);
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      await test.step('header', async () => {
        expect.soft(text).toContain(messages.pdf.brand);
        expect.soft(text).toContain(messages.pdf.title);
      });
      await test.step('item columns', async () => {
        for (const column of messages.pdf.columns) {
          // The PDF prints column titles in capital letters.
          expect.soft(text.toUpperCase()).toContain(column.toUpperCase());
        }
      });
      await test.step('thank-you line', async () => {
        expect.soft(text).toContain(messages.pdf.thankYou);
      });
    });

    test('TC-089a PDF Ship To shows the name and postal code', { tag: ['@smoke', '@high'] }, async ({ checkoutCompletePage, pdfReader }) => {
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      expect.soft(text).toContain(`${shippingInfo.valid.firstName} ${shippingInfo.valid.lastName}`);
      expect.soft(text).toContain(shippingInfo.valid.postalCode);
    });

    test('TC-089b PDF lists every ordered product with its price', { tag: ['@smoke', '@high'] }, async ({ checkoutCompletePage, pdfReader }) => {
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      for (const product of products) {
        expect.soft(text).toMatch(new RegExp(`${escapeRegExp(product.name)}\\s+${escapeRegExp(formatPrice(product.price))}`));
      }
    });

    test('TC-089c PDF shows Quantity 1 for every product', { tag: ['@smoke', '@high'] }, async ({ checkoutCompletePage, pdfReader }) => {
      test.fail(true, knownBugs['TC-089c']);
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      // Expected row: "1 <product name> <price>" (Quantity, Description, Price).
      for (const product of products) {
        expect.soft(text).toMatch(new RegExp(`^1\\s+${escapeRegExp(product.name)}\\s`, 'm'));
      }
    });

    test('TC-092a PDF Item total equals the sum of quantity x price', { tag: ['@smoke', '@high'] }, async ({ checkoutCompletePage, pdfReader }) => {
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      expect(text).toMatch(new RegExp(`Item total:?\\s+${escapeRegExp(formatPrice(totals.itemTotal))}`));
    });

    test('TC-092b PDF Tax equals 8% of Item total', { tag: ['@smoke', '@high'] }, async ({ checkoutCompletePage, pdfReader }) => {
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      expect(text).toMatch(new RegExp(`^Tax:?\\s+${escapeRegExp(formatPrice(totals.tax))}`, 'm'));
    });

    test('TC-092c PDF Total equals Item total + Tax', { tag: ['@smoke', '@high'] }, async ({ checkoutCompletePage, pdfReader }) => {
      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      expect(text).toMatch(new RegExp(`^Total:?\\s+${escapeRegExp(formatPrice(totals.total))}`, 'm'));
    });

    test('TC-093 Generate PDF order after session timeout still downloads the PDF', { tag: ['@edge', '@medium'] }, async ({ session, checkoutCompletePage }) => {
      await session.expire();

      const download = await checkoutCompletePage.generatePdf();

      expect(download.suggestedFilename()).toMatch(pdfFileNamePattern);
    });
  });

  // The order time is taken when Finish is clicked, so the fixed device time is set just before Finish
  // (after login, so the session cookie expiry is not affected).
  test.describe('an order is completed at a fixed device time', () => {
    test.beforeEach(async ({ shop }) => {
      await shop.openOverview(products, shippingInfo.valid);
    });

    test('TC-088 PDF order date and time use the local time format', { tag: ['@medium'] }, async ({ page, checkoutOverviewPage, checkoutCompletePage, pdfReader }) => {
      await page.clock.setFixedTime(new Date(pdfTime.sampleOrder.time));
      await checkoutOverviewPage.clickFinish();

      const text = await pdfReader.readText(await checkoutCompletePage.generatePdf());

      expect(text).toContain(pdfTime.sampleOrder.expectedOrderDate);
    });

    test('TC-090 PDF file name uses date and time in UTC', { tag: ['@medium'] }, async ({ page, checkoutOverviewPage, checkoutCompletePage }) => {
      await page.clock.setFixedTime(new Date(pdfTime.sampleOrder.time));
      await checkoutOverviewPage.clickFinish();

      const download = await checkoutCompletePage.generatePdf();

      expect(download.suggestedFilename()).toBe(pdfTime.sampleOrder.expectedFileName);
    });

    test('TC-091 PDF file name uses the UTC date when the local date is different', { tag: ['@edge', '@low'] }, async ({ page, checkoutOverviewPage, checkoutCompletePage }) => {
      await page.clock.setFixedTime(new Date(pdfTime.dayChangeOrder.time));
      await checkoutOverviewPage.clickFinish();

      const download = await checkoutCompletePage.generatePdf();

      expect(download.suggestedFilename()).toMatch(new RegExp(`^${escapeRegExp(pdfTime.dayChangeOrder.expectedFileNamePrefix)}`));
    });
  });
});
