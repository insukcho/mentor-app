import { test, expect } from '@playwright/test';

test.describe('US 1-1 멘토 검색', () => {
  test('AC-1 조건 검색: 네 조건을 모두 만족하는 멘토만 보인다', async ({ page }) => {
    // Given: 빅테크 경험·경력·국가·시간대가 서로 다른 멘토들이 등록되어 있다
    await page.goto('/');

    // When: "경력 10년 이상 · 경험 빅테크 있음 · 국가 대한민국 · 시간대 ±3시간"으로 필터를 적용한다
    await page.getByLabel('경력').selectOption({ label: '10년 이상' });
    await page.getByLabel('경험').selectOption({ label: '빅테크 있음' });
    await page.getByLabel('국가').selectOption({ label: '대한민국' });
    await page.getByLabel('시간대').selectOption({ label: '±3시간' });
    await page.getByRole('button', { name: '필터 적용' }).click();

    // Then: 네 조건을 모두 만족하는 멘토(Mina, Hana)만 결과에 보인다
    await expect(page.getByText('조건에 맞는 멘토 2명')).toBeVisible();
    await expect(page.getByText('Mina')).toBeVisible();
    await expect(page.getByText('Hana')).toBeVisible();

    // And: 하나라도 만족하지 않는 멘토는 보이지 않는다
    // (Alex: 국가 JP, Jin: 시차 4, Sora·Dae·Yuna·Sam·Leo: 빅테크 없음 등)
    for (const name of ['Alex', 'Jin', 'Sora', 'Dae', 'Yuna', 'Sam', 'Leo']) {
      await expect(page.getByText(name)).toHaveCount(0);
    }
  });
});
