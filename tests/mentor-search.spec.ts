import { test, expect, type Page } from '@playwright/test';

type Filter = { 경력?: string; 경험?: string; 국가?: string; 시간대?: string };

async function applyFilter(page: Page, filter: Filter) {
  for (const [label, option] of Object.entries(filter)) {
    await page.getByLabel(label).selectOption({ label: option });
  }
  await page.getByRole('button', { name: '필터 적용' }).click();
}

const 크리스의_조건: Filter = {
  경력: '10년 이상',
  경험: '빅테크 있음',
  국가: '대한민국',
  시간대: '±3시간',
};

test.describe('US 1-1 멘토 검색', () => {
  test('AC-1 조건 검색: 네 조건을 모두 만족하는 멘토만 보인다', async ({ page }) => {
    // Given: 빅테크 경험·경력·국가·시간대가 서로 다른 멘토들이 등록되어 있다
    await page.goto('/mentors');

    // When: "경력 10년 이상 · 경험 빅테크 있음 · 국가 대한민국 · 시간대 ±3시간"으로 필터를 적용한다
    await applyFilter(page, 크리스의_조건);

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

  test('AC-2 비교 정보: 각 카드에 비교에 필요한 정보가 보인다', async ({ page }) => {
    // Given: 검색 결과가 있다
    await page.goto('/mentors');
    await applyFilter(page, 크리스의_조건);
    await expect(page.getByText('조건에 맞는 멘토 2명')).toBeVisible();

    // When: 결과 목록을 본다
    const cards = page.getByRole('listitem');
    await expect(cards).toHaveCount(2);

    // Then: 각 카드에 이름·직무·경력 연수·빅테크 경험·국가·시간대(시차)가 보인다
    const mina = cards.filter({ hasText: 'Mina' });
    await expect(mina).toContainText('시니어 백엔드 엔지니어');
    await expect(mina).toContainText('경력 10년');
    await expect(mina).toContainText('빅테크 경험');
    await expect(mina).toContainText('대한민국');
    await expect(mina).toContainText('시차 3시간');

    const hana = cards.filter({ hasText: 'Hana' });
    await expect(hana).toContainText('테크 리드');
    await expect(hana).toContainText('경력 15년');
    await expect(hana).toContainText('빅테크 경험');
    await expect(hana).toContainText('대한민국');
    await expect(hana).toContainText('시차 0시간');
  });

  test('AC-3 결과 없음: 안내 문구와 [필터 초기화] 버튼이 보인다', async ({ page }) => {
    // Given: 조건을 모두 만족하는 멘토가 없다
    // (15년 이상은 Hana뿐이고 Hana는 빅테크 경험이 있으므로 "빅테크 없음"과 만족하는 멘토가 없다)
    await page.goto('/mentors');

    // When: 필터를 적용한다
    await applyFilter(page, { 경력: '15년 이상', 경험: '빅테크 없음' });

    // Then: "조건에 맞는 멘토가 없습니다" 안내가 보인다
    await expect(page.getByText('조건에 맞는 멘토가 없습니다')).toBeVisible();

    // And: [필터 초기화] 버튼이 보인다
    await expect(page.getByRole('button', { name: '필터 초기화' })).toBeVisible();
  });
});
