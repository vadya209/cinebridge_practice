export class AboutPage {

  constructor(page) {
    this.page = page;
  }

  // =====================================================
  // OPEN WEBSITE
  // =====================================================

  async openWebsite(url) {

    console.log('Opening site');

    await this.page.goto(url, {
      waitUntil: 'domcontentloaded'
    });

    await this.page.waitForTimeout(5000);
  }

  // =====================================================
  // BROWSE CATALOGUE
  // =====================================================

  async browseCatalogue() {

    console.log('Browse Catalogue');

    await this.page.getByRole('button', {
      name: 'Browse Catalogue'
    }).click();

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // OPEN ABOUT
  // =====================================================

  async openAbout() {

    console.log('About');

    await this.page.getByRole('link', {
      name: 'About'
    }).first().click();

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // REQUEST DEMO
  // =====================================================

  async requestDemo() {

    console.log('Request Demo');

    await this.page.getByRole('button', {
      name: 'Request a Demo'
    }).click();

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // CLICK FIFTH BUTTON
  // =====================================================

  async clickFifthButton() {

    console.log('Button nth5');

    const button = this.page
      .getByRole('button')
      .nth(5);

    await button.scrollIntoViewIfNeeded();

    await button.click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // NEXT BUTTON
  // =====================================================

  async clickNextButton() {

    console.log('Next button');

    await this.page.locator(
      'div:nth-child(2) > button:nth-child(2)'
    ).click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // OPEN MENU
  // =====================================================

  async openMenu() {

    console.log('Menu');

    const menuButton = this.page
      .locator('.w-12')
      .first();

    await menuButton.click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // BIOGRAPHY
  // =====================================================

  async clickBiography() {

    console.log('Biography');

    const biographyButton = this.page.getByRole('button', {
      name: 'Biography'
    });

    await biographyButton.click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // PARAMOUNT
  // =====================================================

  async clickParamount() {

    console.log('Opening By Studio');

    // scroll page slightly down
    await this.page.mouse.wheel(0, 1000);

    await this.page.waitForTimeout(3000);

    // click By Studio
    await this.page.locator('text=By Studio')
      .first()
      .click({
        force: true
      });

    await this.page.waitForTimeout(3000);

    console.log('Paramount');

    // click Paramount
    await this.page.getByRole('button', {
      name: 'Paramount',
      exact: true
    }).click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // PROFILE DROPDOWN
  // =====================================================

  async openProfileDropdown() {

    console.log('Opening Profile Dropdown');

    await this.page.getByRole('button', {
      name: 'Profile'
    }).click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // SETTINGS
  // =====================================================

  async clickSettings() {

    console.log('Settings');

    await this.page.getByRole('button', {
      name: 'Settings'
    }).click({
      force: true
    });

    await this.page.waitForTimeout(3000);
  }

  // =====================================================
  // SIGN OUT
  // =====================================================

  async clickSignOutIcon() {

    console.log('Opening PC Dropdown');

    await this.page.waitForTimeout(3000);

    // click PC logo
    await this.page.locator('.rounded-full')
      .nth(0)
      .click({
        force: true
      });

    await this.page.waitForTimeout(3000);

    console.log('Sign Out');

    // click visible Sign Out button
    const signOutButton = this.page.getByRole('button', {
      name: 'Sign Out'
    }).last();

    await signOutButton.click({
      force: true
    });

    await this.page.waitForTimeout(5000);
  }

}