import { test, expect } from '@playwright/test';

test('test1',async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    //await page.goto("https://demowebshop.tricentis.com/register");
    
    //compare snapshot of the page

   
    //approach 1
     /**
     * First time, it will be failed. Since, the snap is not saved in the specified location
     * only difference, is in 1st approach, we can specify the image name. 
     *
     */
    //expect(await page.screenshot()).toMatchSnapshot("homepage.png");

    //appraoch 2
    /**
     * First time, it will be failed. Since, the snap is not saved in the specified location
     */
    await expect(page).toHaveScreenshot();

    
    //compare snapshot of the element

    const logo=page.locator("img[alt='Tricentis Demo Web Shop']");
    expect(await logo.screenshot()).toMatchSnapshot("logo.png");


})