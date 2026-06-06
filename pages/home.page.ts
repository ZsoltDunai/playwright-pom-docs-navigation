import { expect } from '@playwright/test';
import { Paths } from './constants';
import { BasePage } from './base.page';
import { PageFactory } from './page-factory';

export class HomePage extends BasePage {
  readonly heroHeading = this.page.getByRole('heading', { level: 1 });
  readonly getStartedLink = this.page.getByRole('link', { name: 'Get started' });

  async goto(): Promise<void> {
    await this.gotoPath(Paths.home);
  }

  async expectOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(/playwright\.dev\/?$/);
    await expect(this.heroHeading).toContainText('Playwright enables reliable');
    await expect(this.getStartedLink).toBeVisible();
  }

  async clickGetStarted(): Promise<ReturnType<PageFactory['installationPage']>> {
    await this.getStartedLink.click();
    const installationPage = this.pages.installationPage();
    await installationPage.expectOnPage();
    return installationPage;
  }

  private get pages(): PageFactory {
    return new PageFactory(this.page);
  }
}
