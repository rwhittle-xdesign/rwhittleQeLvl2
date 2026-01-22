# rwhittleQeLvl2
BDD repo for level 2 assessment

## Overview
This is a Playwright + Cucumber BDD testing framework for testing [SauceDemo](https://www.saucedemo.com), an e-commerce demo website.

## Tech Stack
- **Playwright**: Modern browser automation framework
- **Cucumber**: BDD framework for writing human-readable test scenarios
- **TypeScript**: Type-safe JavaScript for better development experience
- **Node.js**: JavaScript runtime environment

## Project Structure
```
├── features/              # Cucumber feature files (BDD scenarios)
│   ├── login.feature      # Login functionality tests
│   └── products.feature   # Product catalog tests
├── src/
│   ├── pages/            # Page Object Models
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   └── ProductDetailsPage.ts
│   ├── steps/            # Step definitions
│   │   ├── loginSteps.ts
│   │   └── productSteps.ts
│   └── support/          # Test setup and configuration
│       ├── world.ts      # Custom World with Playwright integration
│       └── hooks.ts      # Before/After hooks
├── cucumber.js           # Cucumber configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Node.js dependencies and scripts
```

## Installation

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Setup
1. Clone the repository:
```bash
git clone <repository-url>
cd rwhittleQeLvl2
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install chromium
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run specific feature:
```bash
npm run test:login      # Run login tests only
npm run test:products   # Run product tests only
```

### Run with custom options:
```bash
npx cucumber-js features/login.feature  # Run specific feature file
```

## Test Scenarios

### Login Feature
- ✅ Successful login with valid credentials
- ✅ Login fails with invalid credentials

### Products Feature
- ✅ View product details
- ✅ Add products to cart

## Test Reports
After running tests, reports are generated:
- `cucumber-report.html` - HTML report with test results
- `cucumber-report.json` - JSON report for CI/CD integration

## Features

### Page Object Model (POM)
The framework uses Page Object Model pattern for better code organization and maintainability:
- `LoginPage`: Handles login page interactions
- `ProductsPage`: Handles product listing interactions
- `ProductDetailsPage`: Handles product details interactions

### Screenshot on Failure
The framework automatically captures screenshots when tests fail, attached to the test report.

### TypeScript Support
Full TypeScript support with type checking for better code quality and IDE support.

## Development

### Adding New Tests
1. Create a new `.feature` file in the `features/` directory
2. Write scenarios using Gherkin syntax
3. Implement step definitions in `src/steps/`
4. Create page objects in `src/pages/` if needed

### Example Feature File:
```gherkin
Feature: Shopping Cart
  Scenario: Add item to cart
    Given I am logged in
    When I add a product to cart
    Then the cart should contain 1 item
```

## Configuration

### Cucumber Configuration (`cucumber.js`)
- Test files location
- Report formats
- TypeScript support via ts-node

### TypeScript Configuration (`tsconfig.json`)
- Target: ES2020
- Module: CommonJS
- Strict type checking enabled

## Contributing
1. Create a feature branch
2. Make your changes
3. Ensure all tests pass
4. Submit a pull request

## License
ISC

