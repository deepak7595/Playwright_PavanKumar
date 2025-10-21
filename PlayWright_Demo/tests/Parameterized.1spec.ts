import { test, expect } from '@playwright/test';

/**
 * Most preferrable one is JSON. --> Always first priority
 * CSV -> Second Priority
 * Excel -> Last priority
 */



/**
 * Important:  even though we run multiple time with different testdata. if the Title of the Test is Same, we will get Duplicate error. 
 * 
 * To avoid that, we have to pass the paramertized data in the Title Itself.. Example Below, 
 */

//testdata
const searchItems:string[]=['laptop', 'Gift card', 'smartphone', 'monitor'];

//Approach : 1


//using for-of loop
/*for(const item of searchItems)
{
test(`search test for ${item}`,async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
        await page.locator("input[value='Search']").click();      // click on the button
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
    });
}
*/

//Approach : 2

//using forEach function
/*searchItems.forEach((item)=>{
    test(`search test for ${item}`,async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
            await page.locator("input[value='Search']").click();      // click on the button
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
        });

})
*/

//Approach : 3

//describe
    test.describe("searching items",async()=>{
        searchItems.forEach((item)=>{
            test(`search test for ${item}`,async ({ page }) => {
                    await page.goto('https://demowebshop.tricentis.com/');
                    await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
                    await page.locator("input[value='Search']").click();      // click on the button
                    await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
                });

    })


})






