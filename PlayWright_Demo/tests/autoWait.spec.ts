import { test, expect } from '@playwright/test';
import { AssertionError } from 'assert';

test('Autowaiting and forcing', async ({ page }) => {
 
  test.setTimeout(50000); // 50 secs     ==> This is set it in local, its only applicable for this test alone. if we set it in local and global, then global setting will be override.
  //test.slow(); // 90 secs  ( Defaul is 30 secs)

  await page.goto('https://demowebshop.tricentis.com/');

  //Assertions - Auto wait works
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/",{timeout:10000});  // default wait is 5s for assertions, but here we override the seconds for this assertions
  await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout:10000}); 

  //Actions - Auto wait works    -- for actions, its 30s by default
  await page.locator('#small-searchterms').fill("Laptop",{force:true}); //search box - Force action( it will not check the actionalibity things. Means, by default playwright do some checks before performing any actions based on what checks we applied.)
  await page.locator('.button-1.search-box-button').click({force:true}); // clicking on search button -Force action



  // Two different Assertion
  // 1) Auto Retrieve Assertion - it follows the timeouts --> It will be applied on Locators and page (await required)
  //2) Non Retrieve Asseryion  - it wont follow the timeouts --> It will be applied on Values. (await not required)


  //Negative -- Opposite applicabel for both Assertions.. 

  //.not().toBeAttached()
  //.not()/toBe()



  // 3 Types of Assertions.

  // Hard Assertions ==> if any assertio gets failed. it wont execute the next lines. It will Terminate the test.

  // example : await expect(page).toHaveTitle("Demo web Shop");

  // Sort Assertions => if the assertion gets failed. It will mark the step as failed, but it wont terminate the test. And next lines of scripts will be executed. Just need to add .soft, next to expect.

  // example : await expect.soft(page).toHaveTitle("Demo web Shop");


/*
  //CODEGEN  


CodeGen or Test Generator
=========================

1) npx playwright codegen -- command to open the codegen
in terminal. This will give us the popup along with browser window.. Once steps are captured, we copy the code, and create one file and paste it manually.

2) To create test file through CODEGEN. (No manual efforts are required).
npx playwright codegen -o tests/codegen.spec.ts  or npx playwright codegen --output tests/codegen.spec.ts

-o -> represent output
tests/codegen.spec.ts -> file path, along with name of the file. 

3) if we want to perform this on any specific device. 
npx playwright codegen -o tests/codegen.spec.ts --device "iphone 15"  

if we specify the device name, then the resolution of the window will be the same as the device we provide. if specified device is not available, then playwright will suggest the devices.


4) if we want to perform it in specific BROWSER. 

npx playwright codegen -o tests/codegen.spec.ts -b firefox  or npx playwright codegen -o tests/codegen.spec.ts --browser firefox   ==> codegen.spec.ts is a file name. 


5) npx playwright codegen -o tests/codegen.spec.ts --viewport-size "1280,720" 

This will open the browser in the specified viewport. 



*/
});