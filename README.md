# Playwright POM Navigation Demo

Page Object Model (POM) example for navigating the [Playwright](https://playwright.dev) documentation site.

## Flow

1. Open the Playwright homepage
2. Click **Get started**
3. Open **Writing tests** from the docs sidebar

## Structure

```
pages/          # Page objects (BasePage → DocsLayoutPage → concrete pages)
fixtures/       # Playwright fixtures for page object injection
tests/          # Spec files
```

## Setup

```bash
npm install
npx playwright install
```

## Run tests

```bash
npm test
npm run test:chromium
npm run test:headed
```
