class DashboardPage {
  constructor(page) {
    this.page = page;
    this.welcomeMessage = page.locator('text=Welcome'); // update selector
  }

  async getWelcomeText() {
    return this.welcomeMessage.textContent();
  }
}

module.exports = { DashboardPage };
