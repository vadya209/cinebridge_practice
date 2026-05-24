import { test as setup } from '@playwright/test';

import { AuthPage } from '../pages/AuthPage';

import authData from '../test-data/authData.json';

setup('authenticate user', async ({ page }) => {

  const authPage = new AuthPage(page);

  await authPage.openLoginPage(authData.url);

  await authPage.login(
    authData.email,
    authData.password
  );

  await authPage.verifyLogin();

  await authPage.saveSession();

});