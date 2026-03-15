import { expect, test } from '@playwright/test';

test('signup then login works on live site', async ({ page, browser }) => {
  const runId = Date.now();
  const email = `live-user-${runId}@example.com`;
  const password = `LivePass${runId}!`;

  await page.goto('/auth');

  await page.getByRole('button', { name: '회원가입' }).click();
  await page.getByPlaceholder('이름').fill('Live Test User');
  await page.getByPlaceholder('이메일').fill(email);
  await page.getByPlaceholder('비밀번호').fill(password);
  const failedRequests: string[] = [];
  page.on('requestfailed', (request) => {
    failedRequests.push(
      `${request.method()} ${request.url()} :: ${request.failure()?.errorText ?? ''}`,
    );
  });

  await page.getByRole('button', { name: '회원가입' }).last().click();
  await page.waitForTimeout(1500);

  const networkErrorVisible =
    (await page.getByText('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.').count()) > 0;

  if (networkErrorVisible) {
    throw new Error(
      `signup failed with network error; requestfailed=${failedRequests.join(' | ')}`,
    );
  }

  await expect(page).toHaveURL(/\/dashboard$/);

  const freshContext = await browser.newContext();
  const loginPage = await freshContext.newPage();

  await loginPage.goto('/auth');
  await loginPage.getByPlaceholder('이메일').fill(email);
  await loginPage.getByPlaceholder('비밀번호').fill(password);
  await loginPage.getByRole('button', { name: '로그인' }).last().click();
  await expect(loginPage).toHaveURL(/\/dashboard$/);

  await freshContext.close();

  expect(failedRequests).toEqual([]);
});
