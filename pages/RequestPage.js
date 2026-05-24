export class RequestPage {

  constructor(page) {
    this.page = page;
  }

  async openRequestDemo() {

    console.log('Opening Request Demo');

    await this.page.getByRole('button', {
      name: 'Request a Demo'
    }).click();

    await this.page.waitForTimeout(3000);
  }

  async submitRequest() {

    console.log('Submitting Request');

    await this.page.getByRole('button')
      .nth(5)
      .click();

    await this.page.waitForTimeout(2000);
  }

}