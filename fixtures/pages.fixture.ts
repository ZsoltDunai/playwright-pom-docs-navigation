import { test as base } from '@playwright/test';
import { PageFactory } from '../pages/page-factory';
import { HomePage } from '../pages/home.page';
import { InstallationPage } from '../pages/docs/installation.page';
import { WritingTestsPage } from '../pages/docs/writing-tests.page';

type PageObjects = {
  homePage: HomePage;
  installationPage: InstallationPage;
  writingTestsPage: WritingTestsPage;
};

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
