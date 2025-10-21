import { test, expect } from '@playwright/test';
 
test.describe('Contact Form - 4 Locator Methods for Each Field', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.flipkart.com/');
   // await page.pause();
 
  });
 
test('Email-xpath',async({page}) =>
{
     

  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('Poco m6 plus 5g mobile');
  await page.getByRole('button', { name: 'Search for Products, Brands' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Bestseller POCO M6 Plus 5G (Ice Silver, 128 GB) Add to Compare POCO M6 Plus 5G' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await page1.getByRole('button', { name: 'Enter Delivery Pincode' }).click();
  await page1.getByText('Select Delivery Address').click();
  await page1.getByRole('button', { name: '✕' }).click();
});
 
 
  
});