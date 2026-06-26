import { test, expect } from '@playwright/test';

test.describe('WhySection', () => {
  test.beforeEach(async ({ page }) => {
    // Go to the landing page where WhySection is rendered
    await page.goto('/');
  });

  test('should render the WhySection with correct title', async ({ page }) => {
    const title = page.getByRole('heading', { name: 'Why AGENTS.md?' });
    await expect(title).toBeVisible();
  });

  test('should display the core value propositions with data-testids', async ({ page }) => {
    const section = page.locator('section#why');

    // Check main introductory text
    await expect(page.getByTestId('human-intro')).toContainText('README.md files are for humans');
    await expect(page.getByTestId('agent-intro')).toContainText('AGENTS.md complements this');

    // Check specific value propositions
    await expect(page.getByTestId('value-prop-1')).toContainText('Give agents a clear, predictable place for instructions.');
    await expect(page.getByTestId('value-prop-2')).toContainText('Keep READMEs concise and focused on human contributors.');
    await expect(page.getByTestId('value-prop-3')).toContainText('Provide precise, agent-focused guidance that complements existing README and docs.');

    // Check outro
    await expect(page.getByTestId('outro')).toContainText('Rather than introducing another proprietary file');
  });

  test('should have the correct section ID for anchor links', async ({ page }) => {
    const section = page.locator('section#why');
    await expect(section).toBeVisible();
    await expect(section).toHaveId('why');
  });
});
