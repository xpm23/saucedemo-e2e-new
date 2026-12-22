import { InventoryItemComponent } from './components/InventoryItemComponent.js';

export class ProductsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = '/inventory.html';
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.sortOptions = this.sortDropdown.getByRole('option');
    // The selected option label is a plain <span> next to the dropdown, so a test id is used.
    this.activeSortOption = page.getByTestId('active-option');
    this.items = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.productButtons = this.items.getByRole('button', { name: /^(Add to cart|Remove)$/ });
  }

  async goto() {
    await this.page.goto(this.path);
  }

  /** @param {string} name product name */
  item(name) {
    return new InventoryItemComponent(this.items.filter({ has: this.page.getByText(name, { exact: true }) }));
  }

  async addToCart(name) {
    await this.item(name).addToCart();
  }

  async removeFromCart(name) {
    await this.item(name).remove();
  }

  /** @param {string} label visible option text, for example "Name (Z to A)" */
  async sortBy(label) {
    await this.sortDropdown.selectOption({ label });
  }
}
