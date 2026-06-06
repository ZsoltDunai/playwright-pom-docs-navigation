import { expect } from '@playwright/test';
import { Paths } from '../constants';
import { PageFactory } from '../page-factory';
import { DocsLayoutPage } from './docs-layout.page';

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

  async goToWritingTests(): Promise<ReturnType<PageFactory['writingTestsPage']>> {
    await this.openSidebarPage('Writing tests');
    const writingTestsPage = this.pages.writingTestsPage();
    await writingTestsPage.expectOnPage();
    return writingTestsPage;
  }

  private get pages(): PageFactory {
    return new PageFactory(this.page);
  }
}
