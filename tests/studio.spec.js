const { test, expect } = require('@playwright/test');
const { StudioPage } = require('../pages/studioPage.js');
const studioData = require('../test-data/studioData.json');

test('Studio - Create Studio', async ({ page }) => {

  const studioPage = new StudioPage(page);

  // ─── Navigate to Studios ───────────────────────────────────────
  await studioPage.goto();

  // ─── Create Studio ─────────────────────────────────────────────
  await studioPage.createStudio(studioData.create);

});