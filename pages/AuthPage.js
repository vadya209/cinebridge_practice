export class AuthPage {

  constructor(page) {
    this.page = page;
  }

  async openLoginPage(url) {

    await this.page.goto(url);
  }

  async login(email, password) {

    await this.page
      .getByPlaceholder('Enter your E-mail')
      .fill(email);

    await this.page
      .getByPlaceholder('Enter your Password')
      .fill(password);

    await this.page
      .getByRole('button', {
        name: 'Login'
      })
      .click();
  }

  async verifyLogin() {

    await this.page.waitForSelector('text=Profile');
  }

  async saveSession() {

    await this.page.context().storageState({
      path: 'storageState.json'
    });
  }

}