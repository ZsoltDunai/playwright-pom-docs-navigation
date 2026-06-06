import { test as base } from '@playwright/test';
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
    await use(new HomePage(page));
  },
  installationPage: async ({ page }, use) => {
    await use(new InstallationPage(page));
  },
  writingTestsPage: async ({ page }, use) => {
    await use(new WritingTestsPage(page));
  },
});

export { expect } from '@playwright/test';
