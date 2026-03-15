import { type Page, type Route, expect, test } from '@playwright/test';

const project = {
  id: 'test-id',
  title: 'Test Project',
  status: 'draft',
  description: null,
  userId: 'user-1',
  createdAt: '2026-03-10T00:00:00.000Z',
  updatedAt: '2026-03-10T00:00:00.000Z',
} as const;

const brainstormEntries = [
  {
    id: 'brainstorm-1',
    projectId: project.id,
    rawText: '1인 창업자를 위한 AI 제품 빌더',
    category: 'idea',
    order: 0,
    createdAt: '2026-03-10T00:00:00.000Z',
  },
] as const;

async function mockWizardApi(page: Page) {
  await page.route('**/api/auth/sign-in/email', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        token: 'test-token',
        user: { id: 'user-1', email: 'founder@example.com', name: 'Test User' },
      }),
    });
  });

  await page.route('**/api/projects', async (route: Route) => {
    const method = route.request().method();

    if (method === 'GET') {
      await route.fulfill({ json: [] });
      return;
    }

    if (method === 'POST') {
      await route.fulfill({ json: project });
      return;
    }

    await route.continue();
  });

  await page.route('**/api/projects/test-id', async (route: Route) => {
    await route.fulfill({ json: project });
  });

  await page.route('**/api/projects/test-id/brainstorm', async (route: Route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ json: brainstormEntries });
      return;
    }

    await route.continue();
  });

  await page.route('**/api/projects/test-id/spec', async (route: Route) => {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Not found' }),
    });
  });

  await page.route('**/api/projects/test-id/planning', async (route: Route) => {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Not found' }),
    });
  });

  await page.route('**/api/projects/test-id/branding', async (route: Route) => {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Not found' }),
    });
  });

  await page.route('**/api/projects/test-id/marketing', async (route: Route) => {
    await route.fulfill({ json: [] });
  });

  await page.route('**/api/projects/test-id/pricing', async (route: Route) => {
    await route.fulfill({
      status: 404,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Not found' }),
    });
  });
}

test.describe('wizard flow', () => {
  test.beforeEach(async ({ page }) => {
    await mockWizardApi(page);
  });

  test('moves from dashboard project creation through export', async ({ page }) => {
    await page.goto('/auth');

    await page.getByPlaceholder('이메일').fill('founder@example.com');
    await page.getByPlaceholder('비밀번호').fill('password123');
    await page.getByRole('button', { name: '로그인' }).last().click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText('아직 프로젝트가 없습니다')).toBeVisible();

    await page.getByRole('button', { name: '새 프로젝트' }).first().click();
    await page.getByPlaceholder('프로젝트명').fill('Test Project');
    await page.getByRole('button', { name: '만들기' }).click();

    await expect(page).toHaveURL(/\/project\/test-id\/brainstorm$/);
    await expect(page.getByRole('heading', { name: '브레인스토밍', exact: true })).toBeVisible();
    await expect(
      page.getByPlaceholder(
        /예: AI가 아이디어를 받아 제품 스펙과 마케팅 카피를 자동으로 만들어주면 좋겠다\./,
      ),
    ).toBeVisible();

    await page.getByRole('link', { name: '다음 단계' }).click();
    await expect(page).toHaveURL(/\/project\/test-id\/spec$/);
    await expect(page.getByRole('heading', { name: '제품 정의' })).toBeVisible();

    await page.getByRole('link', { name: '다음 단계' }).click();
    await expect(page).toHaveURL(/\/project\/test-id\/planning$/);
    await expect(page.getByRole('heading', { name: '서비스 기획' })).toBeVisible();

    await page.getByRole('link', { name: '다음 단계' }).click();
    await expect(page).toHaveURL(/\/project\/test-id\/branding$/);
    await expect(page.getByRole('heading', { name: '브랜딩' })).toBeVisible();

    await page.getByRole('link', { name: '다음 단계' }).click();
    await expect(page).toHaveURL(/\/project\/test-id\/marketing$/);
    await expect(page.getByRole('heading', { name: '마케팅 카피' })).toBeVisible();

    await page.getByRole('link', { name: '다음 단계' }).click();
    await expect(page).toHaveURL(/\/project\/test-id\/pricing$/);
    await expect(page.getByRole('heading', { name: '가격 설계' })).toBeVisible();

    await page.getByRole('link', { name: '다음 단계' }).click();
    await expect(page).toHaveURL(/\/project\/test-id\/export$/);
    await expect(page.getByRole('heading', { name: '문서 내보내기' })).toBeVisible();
  });
});
