# ITPM Assignment-1
# IT23663954
# Group-Y3.S1.WD.IT.02.01

## Summary

This project contains automated test cases for Sinhala text transliteration using Playwright. The test suite includes positive and negative functional test cases to validate the conversion of Romanized Sinhala text to Sinhala script (Unicode). The project is configured to run tests across multiple browsers (Chromium, Firefox, and WebKit).

## Features

- Automated test cases for Sinhala text transliteration
- Positive and negative functional testing
- Cross-browser testing support (Chromium, Firefox, WebKit)
- HTML test reports
- Trace collection for failed tests

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- Git (optional)

## Setup

1. **Clone or download the project:**
   ```bash
   git clone <repository-url>
   cd IT23663954_Assignment1
   ```

2. **Navigate to the project directory:**
   ```bash
   cd IT23663954_Assignment1
   ```

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

   This will install:
   - `@playwright/test` - Playwright testing framework
   - `@types/node` - TypeScript types for Node.js

2. **Install Playwright browsers (optional):**
   ```bash
   npx playwright install
   ```

## Running Test Cases

### Run all tests
```bash
npx playwright test
```

### Run tests in a specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run tests with UI mode (interactive)
```bash
npx playwright test --ui
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

### Run a specific test file
```bash
npx playwright test tests/mytestcase.spec.js
```

### Run tests matching a pattern
```bash
npx playwright test --grep "Pos_Fun"
```

## Viewing Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

The report will open in your default browser showing detailed test results, including:
- Test pass/fail status
- Execution duration
- Screenshots and traces for failed tests
- Browser details

## Project Structure

```
IT23663954_Assignment1/
├── tests/
│   └── mytestcase.spec.js      # Test cases file
├── playwright-report/          # HTML test reports
├── test-results/               # Test results and logs
├── package.json                # Project dependencies
├── playwright.config.js        # Playwright configuration
└── README.md                   # This file
```

## Test Cases Overview

The test suite includes:
- **Positive Functional Tests**: Valid Sinhala transliteration conversions
- **Negative Functional Tests**: Invalid inputs and edge cases
- **UI Tests**: User interface validation

## Configuration

Edit `playwright.config.js` to customize:
- Test directory location
- Timeout settings
- Browser configurations
- Reporter options
- Base URL for testing

## Troubleshooting

- **Tests not running**: Ensure Node.js and npm are installed correctly
- **Browser issues**: Run `npx playwright install` to install browsers
- **Port conflicts**: Check if the test URL is accessible
- **Slow tests**: Adjust timeout settings in `playwright.config.js`

## License

ISC