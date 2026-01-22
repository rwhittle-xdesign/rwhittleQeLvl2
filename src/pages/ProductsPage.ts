import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  async isProductsPageVisible() {
    return await this.page.isVisible('.inventory_list');
  }

  async getPageTitle() {
    return await this.page.textContent('.title');
  }

  async clickProduct(productName: string) {
    await this.page.click(`text=${productName}`);
  }

  async addProductToCart(productName: string) {
    const productItem = this.page.locator('.inventory_item', {
      has: this.page.locator(`text=${productName}`)
    });
    await productItem.locator('button[id^="add-to-cart"]').click();
  }

  async getCartBadgeCount() {
    return await this.page.textContent('.shopping_cart_badge');
  }

  async hasCartBadge() {
    return await this.page.isVisible('.shopping_cart_badge');
  }
}
