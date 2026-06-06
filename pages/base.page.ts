import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  readonly mainNav = this.page.getByRole('navigation', { name: 'Main' });
  readonly docsNavLink = this.mainNav.getByRole('link', { name: 'Docs' });

  protected async gotoPath(path: string): Promise<void> {
    await this.page.goto(path);
    await this.page.waitForLoadState('domcontentloaded');
  }
}
