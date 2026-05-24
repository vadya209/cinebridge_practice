import { test } from '@playwright/test';

import { CataloguePage } from '../pages/CataloguePage';

import catalogueData from '../test-data/catalogueData.json';

test.use({
  storageState: 'storageState.json'
});

test('Catalogue Test', async ({ page }) => {

  const cataloguePage = new CataloguePage(page);

  await page.goto(catalogueData.url);

  await cataloguePage.openCatalogue();

  await cataloguePage.openFilters();

  await cataloguePage.closeFilters();

  await cataloguePage.clickLoadMore();

});