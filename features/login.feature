Feature: SauceDemo Login
  As a user
  I want to login to SauceDemo
  So that I can access the product catalog

  Scenario: Successful login with valid credentials
    Given I am on the SauceDemo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page
    And I should see the page title "Products"

  Scenario: Login fails with invalid credentials
    Given I am on the SauceDemo login page
    When I login with username "invalid_user" and password "wrong_password"
    Then I should see an error message
    And I should see the error text "Epic sadface: Username and password do not match any user in this service"
