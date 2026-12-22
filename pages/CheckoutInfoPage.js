export class CheckoutInfoPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = '/checkout-step-one.html';
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
    this.errorMessage = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto(this.path);
  }

  async fillFirstName(value) {
    await this.firstNameInput.fill(value);
  }

  async fillLastName(value) {
    await this.lastNameInput.fill(value);
  }

  async fillPostalCode(value) {
    await this.postalCodeInput.fill(value);
  }

  /**
   * Fills only the fields that have a value. An empty string ('') means "leave the field empty".
   * @param {{ firstName: string, lastName: string, postalCode: string }} info
   */
  async fillForm(info) {
    if (info.firstName) await this.fillFirstName(info.firstName);
    if (info.lastName) await this.fillLastName(info.lastName);
    if (info.postalCode) await this.fillPostalCode(info.postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async submitForm(info) {
    await this.fillForm(info);
    await this.clickContinue();
  }
}
