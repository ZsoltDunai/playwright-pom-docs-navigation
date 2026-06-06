import { Page } from '@playwright/test';
import { HomePage } from './home.page';
import { InstallationPage } from './docs/installation.page';
import { WritingTestsPage } from './docs/writing-tests.page';

export type PageObjects = {
  homePage: HomePage;
  installationPage: InstallationPage;
  writingTestsPage: WritingTestsPage;
};

export class PageFactory {
  constructor(private readonly page: Page) {}

  homePage(): HomePage {
    return new HomePage(this.page);
  }

  installationPage(): InstallationPage {
    return new InstallationPage(this.page);
  }

  writingTestsPage(): WritingTestsPage {
    return new WritingTestsPage(this.page);
  }
}
