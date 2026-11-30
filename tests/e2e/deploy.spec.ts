import { test, expect } from '@playwright/test';

// 배포(GitHub Pages) 환경 재현: `npm run build` 결과물(dist)을 /mentor-app/ 아래에서
// SPA 폴백 없이 서빙한 서버에 접근한다. (playwright.config.ts의 pages 프로젝트)
test.describe('배포 빌드(dist)', () => {
  test('루트 페이지와 번들 자산이 base 경로(/mentor-app/)에서 로드된다', async ({ page }) => {
    const failed: string[] = [];
    page.on('response', (res) => {
      if (res.status() >= 400) failed.push(`${res.status()} ${res.url()}`);
    });

    const response = await page.goto('./');
    expect(response?.status()).toBe(200);
    await page.waitForLoadState('networkidle');

    expect(failed).toEqual([]);
  });

  test('/mentor-app/mentors 로 직접 접근하면 멘토 찾기 화면이 열린다', async ({ page }) => {
    const response = await page.goto('mentors');

    expect(response?.status()).toBe(200);
    await expect(page.getByRole('heading', { name: '멘토 찾기' })).toBeVisible();
    await expect(page.getByRole('button', { name: '필터 적용' })).toBeVisible();
  });
});
