import {test, expect, Locator} from '@playwright/test';


test('get the list of item populated in search box', async ({page}) => {

    await page.goto("https://www.myntra.com/");
    await page.getByPlaceholder("Search for products, brands and more").type("mobiles");
    await page.waitForTimeout(4000);
    const listofProduct:Locator = page.locator(".desktop-group li");

    const count:number = await listofProduct.count();
    console.log(count);

   /*  for(let i=0; i< count ; i++ ){

        console.log(await listofProduct.nth(i).innerText());
    } */

    for(let i=0; i< count ; i++ ){

        const prod:string = await listofProduct.nth(i).innerText();
        if(prod==='Mobile 5g'){
            await listofProduct.nth(i).click();
            break;
        }
    }
    await page.waitForTimeout(4000);
   
});