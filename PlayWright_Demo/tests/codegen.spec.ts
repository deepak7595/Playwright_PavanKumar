import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page1.getByRole('textbox', { name: 'First name:' }).click();
  await page1.getByRole('textbox', { name: 'First name:' }).click();
  await page1.getByRole('textbox', { name: 'Email:' }).click();
  await page1.getByText('Your Password Password: *').click();
  await page1.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page1.getByRole('textbox', { name: 'Confirm password:' }).click();
  await page2.goto('https://www.google.com/?zx=1756804934092&no_sw_cr=1');
  await page2.getByRole('dialog').locator('div').filter({ hasText: 'Choose Chrome, the browser' }).nth(1).click();
  await page2.getByRole('dialog').locator('div').filter({ hasText: 'Choose Chrome, the browser' }).nth(1).click();
  await page2.getByRole('dialog').locator('div').filter({ hasText: 'Choose Chrome, the browser' }).nth(1).click();
  await page2.getByRole('combobox', { name: 'Search' }).click();
  await page2.getByRole('combobox', { name: 'Search' }).fill('sample');
  await page2.getByRole('heading', { name: 'sample', exact: true }).click();
});