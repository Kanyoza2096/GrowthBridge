import { test, expect } from '@playwright/test';

test.describe('Public SEO and PWA delivery', () => {
  test('serves an installable web app manifest with GrowthBridge brand assets', async ({ request }) => {
    const response = await request.get('/manifest.webmanifest');
    expect(response.ok()).toBeTruthy();
    const manifest = await response.json();
    expect(manifest.name).toMatch(/Growthbridge/i);
    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('/');
    expect(manifest.background_color).toBe('#F8FAFC');
    expect(manifest.theme_color).toBe('#123B5D');
    expect(manifest.icons).toEqual(expect.arrayContaining([
      expect.objectContaining({ src: '/icons/icon-192.svg', sizes: '192x192' }),
      expect.objectContaining({ src: '/icons/icon-512.svg', sizes: '512x512' }),
      expect.objectContaining({ src: '/icons/icon-maskable.svg', purpose: 'maskable' }),
    ]));
  });

  test('serves PNG touch and portrait splash artwork for Apple devices', async ({ request }) => {
    const [touchIcon, splash] = await Promise.all([
      request.get('/icons/apple-touch-icon-v2.png'),
      request.get('/icons/apple-splash-portrait.png'),
    ]);
    expect(touchIcon.ok()).toBeTruthy();
    expect(touchIcon.headers()['content-type']).toContain('image/png');
    expect(splash.ok()).toBeTruthy();
    expect(splash.headers()['content-type']).toContain('image/png');
  });

  test('serves the public offline fallback and service worker', async ({ request }) => {
    const [offline, worker] = await Promise.all([request.get('/offline.html'), request.get('/sw.js')]);
    expect(offline.ok()).toBeTruthy();
    expect(await offline.text()).toContain("You're temporarily offline.");
    expect(worker.ok()).toBeTruthy();
    const workerSource = await worker.text();
    expect(workerSource).toContain('isPrivateOrSensitivePath');
    expect(workerSource).toContain('/admin');
    expect(workerSource).toContain('growthbridge-public-v2');
  });

  test('serves a sitemap with canonical public routes', async ({ request }) => {
    const response = await request.get('/sitemap.xml');
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('xml');
    const xml = await response.text();
    expect(xml).toContain('https://growthbridge.org/');
    expect(xml).toContain('https://growthbridge.org/about');
    expect(xml).toContain('https://growthbridge.org/contact');
  });

  test('registers and activates the public service worker in production', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) throw new Error('Service workers are unavailable');
      await navigator.serviceWorker.ready;
    });
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    expect(context.serviceWorkers().length).toBeGreaterThan(0);
  });

  test('shows the offline fallback when a public navigation loses connectivity', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await context.setOffline(true);
    await page.goto('/offline-verification-page');
    await expect(page.getByRole('heading', { name: "You're temporarily offline." })).toBeVisible();
    await context.setOffline(false);
  });

  test('keeps public light and admin dark theme preferences isolated', async ({ page }) => {
    await page.goto('/');
    await expect.poll(() => page.locator('html').evaluate((root) => (root as HTMLElement).style.colorScheme)).toBe('light');
    await page.evaluate(() => localStorage.setItem('gb_theme', 'dark'));
    await page.goto('/admin/login');
    await expect.poll(() => page.locator('html').evaluate((root) => (root as HTMLElement).style.colorScheme)).toBe('dark');
    await page.evaluate(() => localStorage.setItem('gb_admin_theme', 'light'));
    await page.reload();
    await expect.poll(() => page.locator('html').evaluate((root) => (root as HTMLElement).style.colorScheme)).toBe('light');
    await page.goto('/');
    await expect.poll(() => page.locator('html').evaluate((root) => (root as HTMLElement).style.colorScheme)).toBe('dark');
  });
});
