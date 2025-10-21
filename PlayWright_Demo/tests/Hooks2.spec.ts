/*
open app   -- beforeAll()

login  -- beforeEach()
    find products
logout  -- afterEach()

login
    add product to cart
logout

close app  -- afterAll()

*/

import { test, expect, Page} from '@playwright/test';

/**
 * Page fictor should be same for all the test.. if we use page fictors for all the tests.. That would create chaos.
 * To avoid that, we have to set the Page globally...  Example Below, 
 */

let page: Page;

test.beforeAll('Open app', async({browser})=>{

    page=await browser.newPage();

    await page.goto("https://www.demoblaze.com/index.html")

})

test.afterAll('Closing App', async () => {
    await page.close();
});


test.beforeEach('Login', async()=>{
    
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123');
    await page.locator("button[onclick='logIn()']").click();
    await page.waitForTimeout(2000);
})

test.afterEach('Login', async()=>{
    
    await page.locator('#logout2').click();
})

/**
 * To make it as group, Describe should be used. We have to place the tests, inside the group. 
 * Best practice: 
 *          Keep hooks outside of the groups. So that hooks will be applicable of other groups also, if we have multiple group. 
 *          if we put it inside the groups, then that will be only applicable for that particular group. 
 */
test.describe('mygroup',async()=>{

    test('Find NoOf products', async () => {
        const products = page.locator('#tbodyid .hrefch');
        const count = await products.count();
        console.log('Number of products:', count);
        await expect(products).toHaveCount(9);
    });

    test('Add Product to cart', async () => {
        await page.locator("text='Samsung galaxy s6'").click();

        // Handle alert before the click

        // Page.on or Page.once, can be used... 
        page.on('dialog', async (dialog) => {
            expect(dialog.message()).toContain('Product added');
            await dialog.accept();
        });

        await page.locator('.btn.btn-success.btn-lg').click();
    });

})


