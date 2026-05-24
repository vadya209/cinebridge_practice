const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

  testDir: './tests',   // ← ADD THIS

  timeout: 180000,

  expect: {
    timeout: 10000,
  },

  use: {
    baseURL: 'http://cinebridge-dev.hfc.plus/',
    headless: false,
    viewport: null,
    actionTimeout: 15000,
    navigationTimeout: 30000,
    launchOptions: {
      slowMo: 500,
      args: ['--start-maximized'],
    },
  },

  projects: [
    {
      name: 'setup',
      testMatch: '**/auth.setup.js',
    },
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        viewport: null,
        headless: false,
        storageState: 'storageState.json',
      },
      dependencies: ['setup'],
    },
  ],

});