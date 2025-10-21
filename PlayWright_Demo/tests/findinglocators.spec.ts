import {test, expect,Locator} from "@playwright/test"


test('finding locators', async({page}) => {

    // await page.goto("https://testautomationpractice.blogspot.com/");

    //getByPlaceholder
   // await page.getByPlaceholder("Enter Name").fill("deepak");

    //getByRole
    //await page.getByRole('textbox', {name : 'Enter EMail'}).fill("deepak");   // In name, we can give any of the attribute name, which is available for the element.

    //getByText
    //await expect(page.getByText("Dynamic Button")).toHaveText("Dynamic Button");

    //getByLabel
   // await page.getByLabel("Male").first().click();
   // await page.getByLabel("Male").last().click();  // if we have multiple elements, we can use positions. 

    //getByAlttext
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByAltText("Tricentis Demo Web Shop").click();


    //CSS 
    //Tag.Id
    await page.locator("input#small-searchterms").fill("Computer");

    // Tag.ClassName
    await page.locator("input.search-box-button").click();

    // Tag[attribute=value]
    const getText = await page.locator("//label[@for = 'As']").textContent();
    console.log(getText);

    // Xpath

    await page.locator("//a[text()='Sitemap']").click();
    page.locator("")


   


    await page.waitForTimeout(2000);
    

    



});