/*
3 ways to create trace file(.zip)
------------------------------
1) using playwright.config.ts  -- > where we can set, as like, we do for video and screenshot.

    trace: 'retain-on-failure',  --> trace saved in Test-results same folder, by default. 

2) using command
             npx playwright test mytest.spec.ts --trace on   ===> where we want to trace the specific test..  

3) code(programmitically) -- We need context, to perform trace in Local

     context.tracing.start({screenshots:true,snapshots:true});
     //statements
      context.tracing.stop({path:'trace.zip'});

To view trace file ( 3 ways)
---------------------------
1) from html file--> click on trace.zip
2) through command  - npx plawright show-trace trace.zip
3) utility  -- > https://trace.playwright.dev/    ( drag and drop/upload trace.zip file)

*/

import { test, expect } from "@playwright/test";

test.only("tracing test", async ({ page, context }) => {

   // To Start the Trace  -- Mandatory
  context.tracing.start({ screenshots: true, snapshots: true });

  await page.goto("https://www.demoblaze.com/index.html");
  await page.getByRole("link", { name: "Log in" }).click();
  await page.locator("#loginusername").fill("pavanol");
  await page.locator("#loginpassword").fill("test@123");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("link", { name: "Log out" })).toBeVisible();
  await expect(page.locator("#nameofuser")).toContainText("Welcome pavanol");

  // We need to stop the Trace -- Mandatory
  context.tracing.stop({ path: "trace.zip" }); // --> It will save inside the folder by default on the name of what we gave, we cant specify the location. 

  /**
   * we have two options to view the manually saved trace files.
   * 
   *    1) To open the trace viewer--> npx playwright show-trace filename.zip
   *    2) Another way is -> www.trace.playwright.dev
   *    3) drag and drop the file.
   */

  //To open the trace viewer--> npx playwright show-trace filename.zip


  
});
