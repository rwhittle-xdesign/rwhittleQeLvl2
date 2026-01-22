import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I click on {string}', async function (this: CustomWorld, productName: string) {
  await this.productsPage!.clickProduct(productName);
});

Then('I should see the product details page', async function (this: CustomWorld) {
  const isVisible = await this.productDetailsPage!.isProductDetailsPageVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see the product name {string}', async function (this: CustomWorld, expectedName: string) {
  const productName = await this.productDetailsPage!.getProductName();
  expect(productName).toBe(expectedName);
});

When('I add {string} to the cart', async function (this: CustomWorld, productName: string) {
  await this.productsPage!.addProductToCart(productName);
});

Then('the cart badge should show {string}', async function (this: CustomWorld, expectedCount: string) {
  const count = await this.productsPage!.getCartBadgeCount();
  expect(count).toBe(expectedCount);
});
