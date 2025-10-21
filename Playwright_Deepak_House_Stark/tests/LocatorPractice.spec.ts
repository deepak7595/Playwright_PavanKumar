import { test, expect } from '@playwright/test';
import path from 'path';

// describe tells the actual usage of the test suite

test.describe('Playwright Practice', () => {

    const baseURL = 'http://localhost:3000/locator.html';

    // Before will kick start before launching the test. Ideally its useful for pre-requisite.
    test.beforeEach(async ({ page }) => {
  await page.goto(baseURL);
    });

    // Test 1: Get by role
  test('locator by role', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Playwright Locator Training' })).toBeVisible();
});
});