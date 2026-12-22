export class CheckoutCompletePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = '/checkout-complete.html';
    this.header = page.getByRole('heading', { level: 2 });
    // The dispatch text is a plain <div> with no role, so a test id is used.
    this.completeText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByRole('button', { name: 'Back Home' });
    this.generatePdfButton = page.getByRole('button', { name: 'Generate PDF order' });
  }

  async goto() {
    await this.page.goto(this.path);
  }

  async clickBackHome() {
    await this.backHomeButton.click();
  }

  /** Clicks "Generate PDF order" and returns the Playwright Download. */
  async generatePdf() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.generatePdfButton.click();
    return downloadPromise;
  }
}
