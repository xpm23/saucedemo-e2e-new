export class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = '/';
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto(this.path);
  }

  async fillUsername(value) {
    await this.usernameInput.fill(value);
  }

  async fillPassword(value) {
    await this.passwordInput.fill(value);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  /**
   * Fills only the fields that have a value, then clicks Login.
   * @param {{ username: string, password: string }} user
   */
  async login(user) {
    if (user.username) await this.fillUsername(user.username);
    if (user.password) await this.fillPassword(user.password);
    await this.clickLogin();
  }
}
