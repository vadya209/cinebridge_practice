const { test, expect } = require('@playwright/test');
const { UsersPage } = require('../pages/usersPage.js');
const userData = require('../test-data/usersData.json');

test('Users Management - Invite, Search, Filter, Edit, Pagination', async ({ page }) => {

  const usersPage = new UsersPage(page);

  await usersPage.goto();
  await usersPage.inviteUser(userData.invite);
  await usersPage.search(userData.search.query);

  for (const status of userData.status) {
    await usersPage.pickStatus(status.current, status.select, status.expected);
  }

  await usersPage.editFirstUser(userData.edit.firstName);

  for (let i = 0; i < userData.perPage.length - 1; i++) {
    await usersPage.changePerPage(userData.perPage[i], userData.perPage[i + 1]);
  }

  await usersPage.navigatePages();
  await usersPage.goToPage(2);
  await usersPage.goToPage(1);

  await usersPage.newRequestsTab.click();
  await expect(usersPage.newRequestsTab).toHaveAttribute('aria-selected', 'true');

  await usersPage.allUsersTab.click();
  await expect(usersPage.allUsersTab).toHaveAttribute('aria-selected', 'true');

});