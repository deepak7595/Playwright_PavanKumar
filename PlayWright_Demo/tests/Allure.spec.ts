/**
 * https://playwright.dev/docs/test-reporters
 * 
 * Built in Reports:   List reporter, Line reporter, Dot reporter, HTML reporter, Blob reporter, JSON reporter, JUnit reporter
 * 
 * By default -> Report will be available in Playwright-report folder for in-built one.  Check the configuration --> In Config file.
 * 
 * 
 * Third Party Reports: Allure Reporter, Github Actions Reporter, Mail Reporter, ReportPortal, Monocart, Previous
 * 
* Once script executed, report will be availble in allure-results folder.
* Once execution is over, and report are generated. execute below line in command prompt.  
* 
* -- one time jobs..
* 
* https://github.com/allure-framework/allure-js/tree/main/packages/allure-playwright
* 
* npm install -g allure-commandline  --> one time process  ==> once installed, 
* we need to go to thisPC -> programFile -> allure folder  -> copy the path {inside bin} and config in the environment
* 
* Next -> allure generate ./allure-results -o ./allure-report  --> this will create separate folder where we have the reports.
* 
* To view allure-report:  ==> allure open ./allure-report  ==> ./allure-report is a folder name
* 
* allure generate ./allure-results -o ./allure-report
* allure open ./allure-report
* 
* the above twolines will be used henceforth
 * 
 * 
 * 
 */


import {test,expect} from '@playwright/test';

test.beforeEach('launching app',async({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

})

test('logotest', async ({ page }) => {
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible();
});

test('title test', async ({ page }) => {
    expect(await page.title()).toContain("Demo Web Shop1");
});

test('search test', async ({ page }) => {
    await page.locator('#small-searchterms').fill("laptop");  // fill teh text in search box
    await page.locator("input[value='Search']").click();      // click on the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText("laptop", { ignoreCase: true });
});