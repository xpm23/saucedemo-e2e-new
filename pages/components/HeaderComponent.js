export class HeaderComponent {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    // The cart link has no stable accessible name (it changes with the count), so a test id is used.
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
