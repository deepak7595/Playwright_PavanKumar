import { test, expect } from '@playwright/test';
import { readFileSync, existsSync } from 'fs';
import path from 'path';

test.describe('Playwright Locator Training - Satyam', () => {

   const baseURL = 'http://localhost:3000/locators.html';

   test('Links and Buttons', async ({ page }) => {
  await page.goto(baseURL);

      const [newPage] = await Promise.all([
         page.waitForEvent('popup'),
         page.getByRole('link', { name: 'Playwright docs' }).click()
      ]);
      await expect(newPage).toHaveURL(/playwright.dev/);

      page.once('dialog', dialog => {
         expect(dialog.message()).toContain('Native alert for Playwright dialog handling');
         dialog.dismiss();
      });
      await page.getByRole('button', { name: 'Show native alert' }).click();

      const [download] = await Promise.all([
         page.waitForEvent('download'),
         page.getByRole('button', { name: 'Download Demo' }).click()
      ]);

      const suggestedFilename = download.suggestedFilename();
      const downloadPath = path.join(__dirname, suggestedFilename);
      await download.saveAs(downloadPath);

      expect(existsSync(downloadPath)).toBeTruthy();
      expect(suggestedFilename).toBe('demo.txt');
      const content = readFileSync(downloadPath, 'utf-8');
      expect(content).toBe('Demo content');
   });

   test('Form Submission and Interactions', async ({ page }) => {
      await page.goto(baseURL);

      // Fill in the "Add Student" form fields.
      await page.getByTestId('input-name').fill('John Doe');
      await page.getByTestId('input-email').fill('john.doe@example.com');
      await page.getByTestId('input-course').fill('Cypress');

      // Click the "Add Student" button to submit the form.
      await page.getByTestId('btn-add').click();
      await expect(page.getByText('John Doe')).toBeVisible();

      // The 'Clear' button resets the form to its initial state.
      // The name input's initial state is hardcoded to 'Satyam' in the HTML.
      // Therefore, we should expect the input to contain 'Satyam' after clearing,
      // not an empty string.
      await page.getByTestId('input-name').fill('Temporary Name');
      await page.getByTestId('btn-clear').click();
      await expect(page.getByTestId('input-name')).toHaveValue('Satyam');
   });

   test('Dialog Handling', async ({ page }) => {
      await page.goto(baseURL);

      page.once('dialog', dialog => {
         expect(dialog.message()).toContain('Native confirm — accept?');
         dialog.accept();
      });
      await page.getByTestId('btn-confirm').click();

      page.once('dialog', dialog => {
         expect(dialog.message()).toBe('Accepted');
         dialog.dismiss();
      });
   });

   test('Table Actions', async ({ page }) => {
      await page.goto(baseURL);

      await page.getByTestId('delete-2').click();

      await expect(page.getByRole('heading', { name: 'Delete student #2' })).toBeVisible();
      await expect(page.getByText('Are you sure you want to delete Alice?')).toBeVisible();
      await page.getByTestId('modal-confirm').click();
      await expect(page.getByText('Alice@example.com')).not.toBeVisible();
      await expect(page.locator('#totalCount')).toHaveText('2');

      const [download] = await Promise.all([
         page.waitForEvent('download'),
         page.getByTestId('btn-export').click()
      ]);

      const suggestedFilename = download.suggestedFilename();
      const downloadPath = path.join(__dirname, suggestedFilename);
      await download.saveAs(downloadPath);

      expect(existsSync(downloadPath)).toBeTruthy();
      expect(suggestedFilename).toBe('students.csv');
      const csvContent = readFileSync(downloadPath, 'utf-8');
      expect(csvContent).toContain('Satyam');
      expect(csvContent).not.toContain('Alice');
   });

   test('Iframe Interaction', async ({ page }) => {
      await page.goto(baseURL);
      const frame = page.frameLocator('#demoIframe');

      // Wait for the iframe to load before interacting with its content.
      await frame.getByRole('button', { name: 'Click inside iframe' }).click();
      
      // The text changes after the click, so we wait for the new text.
      await expect(frame.locator('#insideP')).toHaveText('Iframe Button Clicked!');
      await expect(page.locator('#iframeStatus')).toHaveText('iframe clicked -> parent received message');
   });

   test('Shadow DOM Access', async ({ page }) => {
      await page.goto(baseURL);
      const shadowHost = page.locator('#shadow-host');

      await shadowHost.locator('#shadowBtn').click();
      await expect(shadowHost.locator('#shadowInput')).toHaveValue('Clicked inside shadow');
   });

   test('Mouse Events', async ({ page }) => {
      await page.goto(baseURL);

      await page.getByTestId('hover-target').hover();
      await expect(page.locator('#hoverResult')).toHaveText('Hover event fired');

      await page.getByTestId('dbl-target').dblclick();
      await expect(page.locator('#dblResult')).toHaveText('Double click detected');

      await page.getByTestId('right-target').click({ button: 'right' });
      await expect(page.locator('#rightResult')).toHaveText('Right click/contextmenu detected');
   });

test('Locating with CSS and XPath', async ({ page }) => {
  await page.goto(baseURL);

  // CSS: Locate the first row's name cell using a CSS selector.
  await expect(page.locator('tr[data-id="1"] .cell-name')).toHaveText('Satyam');

  // CSS: Locate an input field by its ID within a specific form.
  await page.locator('#addForm #nameInput').fill('CSS User');
  await expect(page.locator('#nameInput')).toHaveValue('CSS User');

  // XPath: Locate the second student's email cell using an XPath expression.
  await expect(page.locator('//tr[@data-id="2"]/td[@class="cell-email"]')).toHaveText('alice@example.com');
  
  // XPath: Find a button by its text.
  await page.locator('//button[text()="Edit"]').nth(1).click();
});
// test('Locating by Text and Role', async ({ page }) => {
//   await page.goto(baseURL);

//   // Locate the header by its role and text.
//   await expect(page.getByRole('heading', { name: 'Playwright Locator Playground-satyam' })).toBeVisible();

//   // Locate a link by its text content.
//   await expect(page.getByText('Playwright docs')).toBeVisible();

//   // Locate a button by its text content.
//   await expect(page.getByText('Add Student')).toBeVisible();
// });
test('Locating by Text and Role', async ({ page }) => {
  await page.goto(baseURL);

  // Locate the heading by its role and text.
  await expect(page.getByRole('heading', { name: 'Playwright Locator Playground-satyam' })).toBeVisible();

  // Locate a link by its text content.
  await expect(page.getByText('Playwright docs')).toBeVisible();

  // Locate a button by its text and role to avoid ambiguity.
  await expect(page.getByRole('button', { name: 'Add Student' })).toBeVisible();
});

});


