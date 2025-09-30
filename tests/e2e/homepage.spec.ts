import { test, expect } from '@playwright/test';

test.describe('ホームページ', () => {
  test('ページが正常に読み込まれる', async ({ page }) => {
    await page.goto('/');

    // ページタイトルを確認
    await expect(page).toHaveTitle(/Create Next App/);

    // Next.jsロゴが表示されることを確認
    await expect(page.locator('img[alt="Next.js logo"]')).toBeVisible();
  });

  test('リンクが正常に動作する', async ({ page }) => {
    await page.goto('/');

    // "Learn"リンクをクリック
    const learnLink = page.locator('a[href*="nextjs.org/learn"]');
    await expect(learnLink).toBeVisible();

    // 新しいタブで開くことを確認
    const [newPage] = await Promise.all([
      page.context().waitForEvent('page'),
      learnLink.click(),
    ]);

    await newPage.waitForLoadState();
    expect(newPage.url()).toContain('nextjs.org');
    await newPage.close();
  });
});
