const { expect } = require('@playwright/test');

class StudioPage {

  constructor(page) {
    this.page = page;

    // ── Navbar ────────────────────────────────────────────────────
    this.profileBtn       = page.getByRole('button', { name: 'Profile' });
    this.studiosLink      = page.getByRole('link', { name: 'Studios' });

    // ── Studios page ──────────────────────────────────────────────
    this.createStudioBtn  = page.getByRole('button', { name: 'Create Studio' });

    // ── Create Studio form ────────────────────────────────────────
    this.studioNameInput  = page.getByPlaceholder('e.g., Creative Hub Studios');
    this.addressInput     = page.getByPlaceholder('e.g., 123 Innovation Drive, Suite 400');
    this.pincodeInput     = page.getByPlaceholder('e.g., 94103');
    this.emailInput       = page.getByPlaceholder('e.g., contact@aero.com');
    this.phoneInput       = page.getByLabel('Phone');
    this.saveBtn          = page.getByRole('button', { name: 'Save' });
  }

  // ── Navigate to Studios page ───────────────────────────────────
  async goto() {
    await this.page.goto('http://cinebridge-dev.hfc.plus/');
    await this.page.waitForLoadState('domcontentloaded');
    await this.profileBtn.waitFor({ state: 'visible', timeout: 30000 });
    await this.profileBtn.click();
    await this.studiosLink.waitFor({ state: 'visible', timeout: 10000 });
    await this.studiosLink.click();
    await this.createStudioBtn.waitFor({ state: 'visible', timeout: 30000 });
  }

  // ── Create a new studio ────────────────────────────────────────
  async createStudio(data) {
    // Generate dynamic values at runtime
    const studioName = `Test Studio ${Date.now()}`;
    const email      = `test${Date.now()}@mail.com`;

    await this.createStudioBtn.click();
    await this.studioNameInput.waitFor({ state: 'visible', timeout: 10000 });

    await this.studioNameInput.fill(studioName);
    await this.addressInput.fill(data.address);
    await this.pincodeInput.fill(data.pincode);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(data.phone);

    await this.saveBtn.click();
    await this.createStudioBtn.waitFor({ state: 'visible', timeout: 20000 });
  }

}

module.exports = { StudioPage };