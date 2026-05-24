export class BookingPage {

  constructor(page) {
    this.page = page;
  }

  async openBookingPage() {

    console.log('Opening Booking Page');

    await this.page.getByRole('link', {
      name: 'Booking'
    }).click();

    await this.page.waitForTimeout(3000);
  }

  async searchBooking(searchText) {

    console.log('Searching Booking');

    await this.page.getByPlaceholder('Search')
      .fill(searchText);

    await this.page.waitForTimeout(2000);
  }

}