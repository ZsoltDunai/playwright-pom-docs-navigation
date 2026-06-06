import { expect } from '@playwright/test';
import { Paths } from '../constants';
import { PageFactory } from '../page-factory';
import { DocsLayoutPage } from './docs-layout.page';
import { WritingTestsPage } from './writing-tests.page';

export class InstallationPage extends DocsLayoutPage {
  readonly heading = this.page.getByRole('heading', { name: 'Installation', level: 1 });
  readonly nextWritingTestsLink = this.page.getByRole('link', { name: 'Next Writing tests »' });

  async goto(): Promise<void> {
    await this.gotoPath(Paths.installation);
  }

  async expectOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/docs\/intro$/);
    await expect(this.heading).toBeVisible();
  }

  async goToWritingTests(): Promise<WritingTestsPage> {
    await this.openSidebarPage('Writing tests');
    const writingTestsPage = new PageFactory(this.page).writingTestsPage();
    await writingTestsPage.expectOnPage();
    return writingTestsPage;
  }
}
