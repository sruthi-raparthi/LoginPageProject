class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('input[name="email"]'); // update here
    this.password = page.locator('input[name="password"]'); // update here
    this.loginBtn = page.locator('button[type="submit"]'); // update here
    this.errorMsg = page.locator('.error-message'); // update if different
  }

  async goto() {
    await this.page.goto('https://finvi.com/login', { waitUntil: 'load', timeout: 60000 });
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async getErrorMessage() {
    return this.errorMsg.textContent();
  }
}

module.exports = { LoginPage };
