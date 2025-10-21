import {test, expect, chromium} from '@playwright/test'

test("login application", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/");
    const url =  await page.url();
    expect(url).toBe("https://demowebshop.tricentis.com/");
    const title = await page.title();
    expect(title).toContain("Web Shop");

    await page.getByText("Log in").click();
    const welcomeNote = await page.getByText("Welcome, Please Sign In!").textContent();
    expect(welcomeNote).toBe("Welcome, Please Sign In!");

    await page.locator("input[value = 'Register']").click();
    const registerPage = await page.locator("div[class='page-title']").innerText();
    expect(registerPage).toBe("Register");

    await page.locator("input[id='gender-male']").click();
    await page.getByLabel("First name:").fill("Deepak");
    await page.getByLabel("Last name:").fill("Deepak");
    await page.getByLabel("Email:").fill("dhakshith123354@gmail.com");
    const userEmail = await page.getByLabel("Email:").inputValue();
    await page.locator("input[name='Password']").fill("Deepak");
    await page.locator("input[name='ConfirmPassword']").fill("Deepak");
    await page.locator("input[name='register-button']").click();


    // const errorLog =  await page.getByText("The specified email already exists").innerText();
    // expect(errorLog).toBe("The specified email already exists");

    const loggedUser = await page.locator("div[class='result']").innerText();
    expect(loggedUser).toBe("Your registration completed");
    await expect(page.locator("input[value='Continue']")).toBeEnabled();
    const sample = await page.getByText(userEmail).innerText();
    console.log(sample);



    
});

