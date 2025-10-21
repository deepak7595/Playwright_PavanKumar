import { test, expect } from '@playwright/test';

test.only('flaky test', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(10000);
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');

});


// we set the retries in config file. Thats for all the test.

// if we want to try the retry for single testcase  ---> npx playwright test test/filename.spec.ts  --retries=3
    // npx playwright test test/filename.spec.ts  --retries=3 --headed