import { expect } from '@playwright/test';
import { Paths } from '../constants';
import { DocsLayoutPage } from './docs-layout.page';

export class WritingTestsPage extends DocsLayoutPage {
  readonly heading = this.page.getByRole('heading', { name: 'Writing tests', level: 1 });
  readonly introductionHeading = this.page.getByRole('heading', { name: 'Introduction', level: 2 });
  readonly firstTestHeading = this.page.getByRole('heading', { name: 'First test', level: 2 });

  async goto(): Promise<void> {
    await this.gotoPath(Paths.writingTests);
  }

  async expectOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/docs\/writing-tests$/);
    await expect(this.heading).toBeVisible();
    await expect(this.introductionHeading).toBeVisible();
    await expect(this.firstTestHeading).toBeVisible();
  }
}
