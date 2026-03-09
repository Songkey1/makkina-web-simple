import { expect, test } from '@playwright/test';

test.describe('auth page', () => {
  test('loads with login selected by default', async ({ page }) => {
    await page.goto('/auth');

    await expect(page.getByRole('heading', { name: '로그인' })).toBeVisible();
    await expect(page.getByPlaceholder('이름')).toHaveCount(0);
    await expect(page.getByRole('button', { name: '로그인' }).first()).toBeVisible();
  });

  test('shows signup form when signup tab is clicked', async ({ page }) => {
    await page.goto('/auth');
    await page.getByRole('button', { name: '회원가입' }).click();

    await expect(page.getByRole('heading', { name: '회원가입' })).toBeVisible();
    await expect(page.getByPlaceholder('이름')).toBeVisible();
  });

  test('hides the name field when switching back to login', async ({ page }) => {
    await page.goto('/auth');
    await page.getByRole('button', { name: '회원가입' }).click();
    await page.getByRole('button', { name: '로그인' }).click();

    await expect(page.getByRole('heading', { name: '로그인' })).toBeVisible();
    await expect(page.getByPlaceholder('이름')).toHaveCount(0);
  });

  test('keeps native validation attributes on auth fields', async ({ page }) => {
    await page.goto('/auth');
    await page.getByRole('button', { name: '회원가입' }).click();

    await expect(page.getByPlaceholder('이름')).toHaveAttribute('required', '');
    await expect(page.getByPlaceholder('이메일')).toHaveAttribute('type', 'email');
    await expect(page.getByPlaceholder('비밀번호')).toHaveAttribute('minlength', '8');
  });
});
