import { test, expect } from '@playwright/experimental-ct-react';
import Section from '../Section';

test('renders correctly with default props', async ({ mount }) => {
  const component = await mount(
    <Section title="Test Title">
      <p>Test Content</p>
    </Section>
  );

  await expect(component).toContainText('Test Title');
  await expect(component).toContainText('Test Content');
  await expect(component.locator('h2')).toHaveClass(/text-3xl font-semibold tracking-tight/);
  await expect(component.locator('h2')).not.toHaveClass(/mx-auto text-center/);
  await expect(component.locator('.prose')).toBeVisible();

  // Default max-w-6xl should be applied
  await expect(component.locator('> div').first()).toHaveClass(/max-w-6xl mx-auto flex flex-col gap-6/);
});

test('applies custom className and id', async ({ mount }) => {
  const component = await mount(
    <Section title="Test Title" className="custom-class" id="test-id">
      <p>Test Content</p>
    </Section>
  );

  await expect(component).toHaveClass(/custom-class px-6/);
  await expect(component).toHaveId('test-id');
});

test('centers heading when center prop is true', async ({ mount }) => {
  const component = await mount(
    <Section title="Test Title" center>
      <p>Test Content</p>
    </Section>
  );

  await expect(component.locator('h2')).toHaveClass(/mx-auto text-center/);
});

test('applies custom maxWidthClass', async ({ mount }) => {
  const component = await mount(
    <Section title="Test Title" maxWidthClass="max-w-4xl">
      <p>Test Content</p>
    </Section>
  );

  await expect(component.locator('> div').first()).toHaveClass(/max-w-4xl mx-auto flex flex-col gap-6/);
});
