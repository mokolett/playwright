// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('crates.io', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('1. На главной странице есть ожидаемые тексты', async ({ page }) => {
    await expect(page).toHaveTitle(/crates\.io/);
    await expect(
      page.getByRole('heading', { level: 1, name: /The Rust community.s crate registry/ }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Install Cargo' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Getting Started' })).toBeVisible();
    await expect(page.getByText('Crates in stock')).toBeVisible();
  });

  test('2. Поиск: заполнение и отправка формы, смена сортировки', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Search' });
    await input.fill('serde');
    await expect(input).toHaveValue('serde');
    await page.getByRole('button', { name: 'Search', exact: true }).click();

    await expect(page).toHaveURL(/\/search\?.*q=serde/);
    await expect(page.getByRole('heading', { level: 1, name: /serde/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'serde', exact: true })).toBeVisible();

    // Интерактивный элемент: выпадающее меню сортировки
    await page.getByRole('button', { name: /Relevance/ }).click();
    await page.getByRole('link', { name: 'All-Time Downloads' }).click();
    await expect(page).toHaveURL(/sort=downloads/);
  });

  test('3. Переход на другую страницу сайта', async ({ page }) => {
    await page.getByRole('link', { name: 'New Crates', exact: true }).click();

    await expect(page).toHaveURL(/\/crates\?sort=new/);
    await expect(page.getByRole('heading', { level: 1, name: 'All Crates' })).toBeVisible();
  });
});
