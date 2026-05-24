export class CataloguePage {

  constructor(page) {
    this.page = page;
  }

  async openCatalogue() {

    console.log('Opening Catalogue');

    await this.page.getByRole('button', {
      name: 'Browse Catalogue'
    }).click();

    await this.page.waitForTimeout(3000);
  }

  async openFilters() {

    console.log('Opening Filters');
    await this.page.getByRole('button', {
      name: /^Filters/
    }).click();

    await this.page.waitForTimeout(2000);
  }

  async closeFilters() {

    console.log('Closing Filters');

    await this.page.locator(
      'button:has(svg.lucide-x)'
    ).last().click();

    await this.page.waitForTimeout(2000);
  }

  async clickLoadMore() {

    console.log('Load More');

    await this.page.getByRole('button', {
      name: 'Load More'
    }).click();

    await this.page.waitForTimeout(3000);
  }

}