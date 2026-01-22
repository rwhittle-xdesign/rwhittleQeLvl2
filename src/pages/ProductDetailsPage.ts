import { Page } from '@playwright/test';

export class ProductDetailsPage {
  constructor(private page: Page) {}

  async isProductDetailsPageVisible() {
    return await this.page.isVisible('.inventory_details');
  }

  async getProductName() {
    return await this.page.textContent('.inventory_details_name');
  }
}
