import { test } from '@playwright/test';

import { BookingPage } from '../pages/BookingPage';

import bookingData from '../test-data/bookingData.json';

test.use({
  storageState: 'storageState.json'
});

test('Booking Test', async ({ page }) => {

  const bookingPage = new BookingPage(page);

  await page.goto(bookingData.url);

  await bookingPage.openBookingPage();

  await bookingPage.searchBooking(
    bookingData.searchText
  );

});