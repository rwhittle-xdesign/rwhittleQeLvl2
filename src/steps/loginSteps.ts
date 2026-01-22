import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Given('I am on the SauceDemo login page', async function (this: CustomWorld) {
  await this.loginPage!.goto();
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
  await this.loginPage!.login(username, password);
});

Then('I should see the products page', async function (this: CustomWorld) {
  const isVisible = await this.productsPage!.isProductsPageVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see the page title {string}', async function (this: CustomWorld, expectedTitle: string) {
  const title = await this.productsPage!.getPageTitle();
  expect(title).toBe(expectedTitle);
});

Then('I should see an error message', async function (this: CustomWorld) {
  const isVisible = await this.loginPage!.isErrorVisible();
  expect(isVisible).toBeTruthy();
});

Then('I should see the error text {string}', async function (this: CustomWorld, expectedError: string) {
  const errorMessage = await this.loginPage!.getErrorMessage();
  expect(errorMessage).toContain(expectedError);
});
