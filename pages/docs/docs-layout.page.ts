import { Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export abstract class DocsLayoutPage extends BasePage {
  readonly sidebar = this.page.getByRole('navigation', { name: 'Docs sidebar' });

  sidebarLink(name: string): Locator {
    return this.sidebar.getByRole('link', { name, exact: true });
  }

  async openSidebarPage(name: string): Promise<void> {
    await this.sidebarLink(name).click();
  }
}
