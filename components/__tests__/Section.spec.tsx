import { test, expect } from '@playwright/experimental-ct-react';
import Section from '../Section';

test.describe('Section component', () => {
  test('renders title and children (happy path)', async ({ mount }) => {
    const component = await mount(
      <Section title="Happy Path Title" data-testid="test-section">
        <p>Happy Path Content</p>
      </Section>
    );

    await expect(component).toBeVisible();

    const heading = component.locator('h2');
    await expect(heading).toContainText('Happy Path Title');
    await expect(heading).not.toHaveClass(/text-center/);

    const content = component.locator('p');
    await expect(content).toContainText('Happy Path Content');
  });

  test('applies custom classes and maxWidthClass', async ({ mount }) => {
    const component = await mount(
      <Section
        title="Custom Class Title"
        className="custom-section-class"
        maxWidthClass="max-w-2xl"
        data-testid="test-section"
      >
        <p>Content</p>
      </Section>
    );

    await expect(component).toHaveClass(/custom-section-class/);

    // maxWidthClass gets applied to the inner div
    const innerContainer = component.locator('div').first();
    await expect(innerContainer).toHaveClass(/max-w-2xl/);
  });

  test('propagates ID attribute correctly', async ({ mount }) => {
    const component = await mount(
      <Section title="ID Title" id="unique-section-id" data-testid="test-section">
        <p>Content</p>
      </Section>
    );

    await expect(component).toHaveId('unique-section-id');
  });

  test('centers heading when center prop is true', async ({ mount }) => {
    const component = await mount(
      <Section title="Centered Title" center data-testid="test-section">
        <p>Content</p>
      </Section>
    );

    const heading = component.locator('h2');
    await expect(heading).toHaveClass(/text-center/);
    await expect(heading).toHaveClass(/mx-auto/);
  });

  test('matches visual snapshot', async ({ mount }) => {
    const component = await mount(
      <Section title="Snapshot Title" center>
        <p>Snapshot Content</p>
      </Section>
    );

    await expect(component).toHaveScreenshot('section-default.png');
  });
});
