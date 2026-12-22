export class SideMenuComponent {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.menu = page.getByRole('navigation');
    // Menu entries mix role "button" and role "link", so the top-level <a> tags of the menu are listed.
    // ':scope > a' skips the Dynamic Catalog submenu links (they sit inside a child <div>).
    this.menuItems = this.menu.locator(':scope > a');
    this.allItemsLink = this.menu.getByRole('button', { name: 'All Items' });
    this.dynamicCatalogButton = this.menu.getByRole('button', { name: 'Dynamic Catalog' });
    this.aboutLink = this.menu.getByRole('link', { name: 'About' });
    this.logoutLink = this.menu.getByRole('button', { name: 'Logout' });
    this.resetAppStateLink = this.menu.getByRole('button', { name: 'Reset App State' });
    this.closeButton = page.getByRole('button', { name: 'Close Menu' });
  }

  async clickAllItems() {
    await this.allItemsLink.click();
  }

  async clickDynamicCatalog() {
    await this.dynamicCatalogButton.click();
  }

  /** @param {string} name submenu option, for example "Spinner" */
  async clickDynamicCatalogOption(name) {
    await this.menu.getByRole('button', { name }).click();
  }

  async clickAbout() {
    await this.aboutLink.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async clickResetAppState() {
    await this.resetAppStateLink.click();
  }

  async close() {
    await this.closeButton.click();
  }
}
