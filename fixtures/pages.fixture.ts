import { test as base } from '@playwright/test';
import { PageFactory, type PageObjects } from '../pages/page-factory';

export const test = base.extend<PageObjects>({
  homePage: async ({ page }, use) => {
    await use(new PageFactory(page).homePage());
  },
  installationPage: async ({ page }, use) => {
    await use(new PageFactory(page).installationPage());
  },
  writingTestsPage: async ({ page }, use) => {
    await use(new PageFactory(page).writingTestsPage());
  },
});

export { expect } from '@playwright/test';
