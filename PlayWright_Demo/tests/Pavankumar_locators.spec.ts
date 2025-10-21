import {test, expect} from '@playwright/test';

// if you store any locators in variable, then we have to import the locators too, along with test, expect

test("verify parabank fields", async ({page}) => {
    await page.goto("file:///D:/My%20Software/Playwright%20Automation/PlayWright_Automation_PavanKumar/Day_19_Locators_Built_in/app.html");

   // await page.getByRole('textbox', {name : 'Username:'}).fill('deepak');

    //await page.getByRole('checkbox', {name : 'Accept terms'}).click();

    await expect (page.getByText('List item 1')).toBeVisible();

    //await page.getByRole ('link', {name: 'link'}).click();

   await page.getByLabel("Email Address:").fill("Deepak");
   await page.getByLabel("Standard").click();
    //Standard

    await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("123456");
    await page.getByPlaceholder("Search products...").fill("Apple");
    await page.getByRole('button', {name : 'Search'}).click();


    await expect(page.getByTitle("Tooltip text")).toHaveText("This text has a tooltip");
    await expect(page.getByText("Hover over these elements to see their titles:")).toBeVisible();


    await expect(page.getByAltText("logo image")).toBeVisible();

    await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
    await page.getByRole('button', {name: 'Edit Profile'}).click();

    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("input.search-box-text[value='Search store']").fill("Sample");

    await page.waitForTimeout(5000);




    




    
    


});