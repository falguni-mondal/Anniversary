import { expect, test } from '@playwright/test';

test.describe('Anniversary Mobile QA Suite', () => {
  test('robots.txt disallows crawlers and PWA manifest resolves', async ({ request }) => {
    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('Disallow: /');

    const manifestRes = await request.get('/manifest.webmanifest');
    expect(manifestRes.status()).toBe(200);
    const manifestJson = (await manifestRes.json()) as { display?: string; name?: string };
    expect(manifestJson.display).toBe('standalone');
    expect(manifestJson.name).toContain('2023');
  });

  test('redirects unauthenticated traffic to /unlock and unlocks with 2023', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/unlock/);

    // Verify zero horizontal overflow on /unlock
    const unlockOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
    expect(unlockOverflow).toBe(true);

    // Reject wrong passphrase
    await page.getByLabel('Our special year').fill('2020');
    await page.getByRole('button', { name: /unlock our story/i }).click();
    await expect(page.getByRole('alert')).toBeVisible();

    // Accept real passphrase 2023
    await page.getByLabel('Our special year').fill('2023');
    await page.getByRole('button', { name: /unlock our story/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('button', { name: /break the wax seal/i }).first()).toBeVisible();
  });

  test('verifies portrait ergonomics, zero overflow, and keepsake navigation', async ({ page }) => {
    // Authenticate via /unlock
    await page.goto('/unlock');
    await page.getByLabel('Our special year').fill('2023');
    await page.getByRole('button', { name: /unlock our story/i }).click();
    await expect(page).toHaveURL(/\/$/);

    // Verify comfortable >= 44px tap target on Wax Seal CTA
    const waxBtn = page.getByRole('button', { name: /break the wax seal/i }).first();
    const box = await waxBtn.boundingBox();
    expect(box).not.toBeNull();
    expect((box?.height ?? 0) >= 44).toBe(true);
    expect((box?.width ?? 0) >= 44).toBe(true);

    // Break seal and check zero horizontal overflow across main storybook
    await waxBtn.click();
    await page.waitForTimeout(700);
    const mainOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
    expect(mainOverflow).toBe(true);

    // Navigate to first Keepsake Postcard detail route
    await page.goto('/memory/first-meet-iskcon');
    await expect(page.getByRole('heading', { name: /first meet at iskcon/i })).toBeVisible();

    const keepsakeOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
    expect(keepsakeOverflow).toBe(true);

    const returnLink = page.getByRole('link', { name: /return to story/i });
    const returnBox = await returnLink.boundingBox();
    expect((returnBox?.height ?? 0) >= 44).toBe(true);
  });

  test('renders cleanly under prefers-reduced-motion: reduce', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/unlock');
    await page.getByLabel('Our special year').fill('2023');
    await page.getByRole('button', { name: /unlock our story/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { name: /our paper-cutout story/i })).toBeVisible();
  });
});
