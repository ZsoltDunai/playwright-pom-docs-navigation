import { test } from '../fixtures/pages.fixture';

test.describe('Playwright docs navigation', () => {
  test('navigates from home via Get started to Writing tests', async ({ homePage }) => {
    await homePage.goto();
    await homePage.expectOnPage();

    const installationPage = await homePage.clickGetStarted();
    await installationPage.expectOnPage();

    const writingTestsPage = await installationPage.goToWritingTests();
    await writingTestsPage.expectOnPage();
  });
});
