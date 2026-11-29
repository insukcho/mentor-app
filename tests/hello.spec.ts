import { test, expect } from '@playwright/test';

test('Hello World 제목이 보인다', async ({ page }) => {
  // Given: 앱이 실행 중이다
  // When: 루트 경로(/)로 접속한다
  await page.goto('/');

  // Then: "Hello World" 제목이 보인다
  await expect(page.getByRole('heading', { name: 'Hello World' })).toBeVisible();
});
