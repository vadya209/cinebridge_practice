import { test } from '@playwright/test';

import { RequestPage } from '../pages/RequestPage';

import requestData from '../test-data/requestData.json';

test.use({
  storageState: 'storageState.json'
});

test('Request Demo Test', async ({ page }) => {

  const requestPage = new RequestPage(page);

  await page.goto(requestData.url);

  await requestPage.openRequestDemo();

  await requestPage.submitRequest();

});