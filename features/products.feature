Feature: SauceDemo Product Catalog
  As a logged-in user
  I want to browse products
  So that I can add them to my cart

  Background:
    Given I am on the SauceDemo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page

  Scenario: View product details
    When I click on "Sauce Labs Backpack"
    Then I should see the product details page
    And I should see the product name "Sauce Labs Backpack"

  Scenario: Add product to cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I add "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2"
