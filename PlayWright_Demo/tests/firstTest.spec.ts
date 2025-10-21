import {test, expect} from "@playwright/test";

// Simple syntax for test.

// test("description", Arrowfunction => {

// });

// http://www.automationpractice.pl/index.php 


// fixture, that should be passed inside the curly braces. playwright provides some fixtures inbuild.

// fixture are global varaibles. --> ex: Pages, Browsers.

// fixture is representing something. 


//Page refers browser page. thats is called fixtures. {page} ---> is mandatory.
// from the fixtures, we have to build the test steps. Means -> through that we do operations.

// all the tests, will return a promise, means something will pass or fail. But something will be returned thats promise.

// Every step, we should include "await", which deals with "Asynchronization". it will wait untill the step gets passed, if it failed, then system will 30 sec by default.
// await should be added for background jobs are included.

// "await" will works only when we set the entire "tests" as asynchronize. To do that, we have to set "asyn".

// One test in one assertion is recommended. if we want to verify multiple things, use multiple "tests"

// awaits should be used, on two cases.
// if the statements return promise or Doing any action on the backend.

test("verify the title of the page", async ({page})=> {
   await page.goto("http://www.automationpractice.pl/index.php");

   //verify title of the page
   let titlePage:string = await page.title();
   console.log(titlePage);

   //verify URL.

let urlPage:string = await page.url();
console.log(urlPage);

   //Another way to verify by using methods from expect
  await expect(page).toHaveTitle("My Shop");

  // verify url.
  await expect(page).toHaveURL(/automationpractice/); //==>  we can use contains, to avoid specifying entire line. To do that, we have to use "/"


});






