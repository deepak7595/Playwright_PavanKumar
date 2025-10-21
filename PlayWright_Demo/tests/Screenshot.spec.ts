import {test,expect} from '@playwright/test'



test('screenshots demo',async ({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

/**
 * Which helps to generate current time with stamp.
 */

// const timestamp=Date.now();

// //page screenshot
// await page.screenshot({path:'Screenshot'+'homepage'+timestamp+'.png'})

//full page screenshot
//await page.screenshot({path:'screenshots/'+'fullpage'+timestamp+'.png', fullPage:true})

//element screenshot
//const logo=page.locator("img[alt='Tricentis Demo Web Shop']");
//logo.screenshot({path:'screenshots/'+'logo'+timestamp+'.png'})

//await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({path:'screenshots/'+'logo'+timestamp+'.png'})

//await page.locator('.product-grid.home-page-product-grid').screenshot({path:'./Screenshot'+'featuredproducts'+timestamp+'.png'})

})

test.only('screenshots from config',async ({page})=>{
 await page.goto('https://www.demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123X'); //password incorrect
  await page.getByRole('button', { name: 'Log in' }).click();
   await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
  
})

//  Preferred Implementation


// To set Screenshot
/**
 * 
 * And we can set the screenshot option in configuration.ts file.
 * Inside the "use" section, add screenshot. 
 * 
 * use: {
 * screenshot:'on-first-failure', --> means first time alone fail, and next time, i will pass
 * screenshot:'only-on-failure', --> Takes screenshot only on failure. 
 * 
 * }
 * 
 * by default, the screenshots will be stored in "test-results". if we dont specify the path.
 */



/**
 * Video recording  -- it will also stored in same test-results folder.
 * 
 * use: {
 * 
 * video : 'retain-on-failure', --> This option preferrable one, bcz it will replace the existing video, only if the testcase fails. 
 * 
 * }
 */
