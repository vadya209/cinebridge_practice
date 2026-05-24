const { expect } = require('@playwright/test');

class UsersPage {

  constructor(page) {
    this.page = page;

    // ── Navbar ────────────────────────────────────────────────────
    this.settingsBtn        = page.getByRole('button', { name: 'Settings' });
    this.usersLink          = page.getByRole('link', { name: 'Users' });

    // ── Users page ────────────────────────────────────────────────
    this.inviteUsersBtn     = page.getByRole('button', { name: 'Invite Users' });
    this.searchInput        = page.getByPlaceholder('Search by name, email, role, or status...');

    // ── Invite modal ──────────────────────────────────────────────
    this.firstNameInput     = page.getByRole('textbox', { name: 'First Name *' });
    this.lastNameInput      = page.getByRole('textbox', { name: 'Last Name *' });
    this.emailInput         = page.getByRole('textbox', { name: 'Email Address *' });
    this.customerTypeCombo  = page.getByRole('combobox', { name: 'Customer Type *' });
    this.rolesCombo         = page.getByRole('combobox').filter({ hasText: 'Select roles' });
    this.companyNameInput   = page.getByRole('textbox', { name: 'Company Name *' });
    this.sendInvitationBtn  = page.getByRole('button', { name: 'Send Invitation' });

    // ── Edit modal ────────────────────────────────────────────────
    this.editFirstNameInput = page.getByRole('textbox', { name: 'Enter first name' });
    this.updateUserBtn      = page.getByRole('button', { name: 'Update User' });

    // ── Tabs ──────────────────────────────────────────────────────
    this.allUsersTab        = page.getByRole('tab', { name: 'All Users' });
    this.newRequestsTab     = page.getByRole('tab', { name: 'New Requests' });

    // ── Pagination ────────────────────────────────────────────────
    this.iconButtons        = page.locator('button.whitespace-nowrap');
    this.pageCombo          = page.getByRole('combobox').last();
  }

  async goto() {
    await this.page.goto('http://cinebridge-dev.hfc.plus/');
    await this.page.waitForLoadState('domcontentloaded');
    await this.settingsBtn.waitFor({ state: 'visible', timeout: 30000 });
    await this.settingsBtn.click();
    await this.usersLink.click();
    await this.searchInput.waitFor({ state: 'visible', timeout: 30000 });
  }

  async inviteUser(data) {
    await this.inviteUsersBtn.click();
    await this.firstNameInput.waitFor({ state: 'visible', timeout: 15000 });

    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);

    await this.customerTypeCombo.click();
    await this.page.getByRole('option', { name: data.customerType, exact: true }).click();

    await this.rolesCombo.click();
    await this.page.waitForTimeout(500);
    await this.page.locator('div:nth-child(2) > .w-4').click();
    await this.page.locator('div:nth-child(3) > .w-4').click();
    await this.page.keyboard.press('Escape');

    await this.companyNameInput.fill(data.companyName);
    await this.sendInvitationBtn.click();

    await this.inviteUsersBtn.waitFor({ state: 'visible', timeout: 20000 });
    await this.searchInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  async search(query) {
    await this.searchInput.fill(query);
    await this.page.waitForTimeout(800);
    await this.searchInput.fill('');
    await this.page.waitForTimeout(800);
  }

  async pickStatus(currentLabel, optionName, expectedLabel) {
    const statusBtn = this.page.locator('button').filter({ hasText: currentLabel }).first();
    await statusBtn.waitFor({ state: 'visible', timeout: 10000 });
    await statusBtn.click();

    const option = this.page.getByRole('option', { name: optionName, exact: true });
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();

    await expect(
      this.page.locator('button').filter({ hasText: expectedLabel }).first()
    ).toBeVisible({ timeout: 10000 });
  }

  async editFirstUser(firstName) {
    await this.iconButtons.nth(0).waitFor({ state: 'visible', timeout: 10000 });
    await this.iconButtons.nth(0).click();
    await this.editFirstNameInput.waitFor({ state: 'visible', timeout: 10000 });
    await this.editFirstNameInput.clear();
    await this.editFirstNameInput.fill(firstName);
    await this.updateUserBtn.click();
    await this.searchInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  async changePerPage(currentValue, nextValue) {
    const combo = this.page.getByRole('combobox').filter({ hasText: String(currentValue) });
    await combo.waitFor({ state: 'visible', timeout: 10000 });
    await combo.click();
    await this.page.waitForTimeout(300);
    await this.page.getByRole('option', { name: String(nextValue), exact: true }).click();
    await this.searchInput.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigatePages() {
    const total    = await this.iconButtons.count();
    const firstBtn = this.iconButtons.nth(total - 4);
    const prevBtn  = this.iconButtons.nth(total - 3);
    const nextBtn  = this.iconButtons.nth(total - 2);

    for (let i = 0; i < 2; i++) {
      if (await nextBtn.isDisabled()) break;
      await nextBtn.click();
      await this.page.waitForTimeout(500);
    }

    if (!await prevBtn.isDisabled()) {
      await prevBtn.click();
      await this.page.waitForTimeout(500);
    }

    await firstBtn.click();
    await this.page.waitForTimeout(500);
  }

  async goToPage(pageNumber) {
    await this.pageCombo.click();
    await this.page.waitForTimeout(300);
    await this.page.getByRole('option', { name: String(pageNumber), exact: true }).click();
    await this.page.waitForTimeout(500);
  }

}

module.exports = { UsersPage };