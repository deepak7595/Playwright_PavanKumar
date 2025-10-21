import { test, expect } from '@playwright/test';
import { subscriptionLocators } from './locators/subscription.locator'; // importing the locators. 
import testData from './data/testData.json';  // Test data
import { randomEmailGenerator } from './utils/helper';  // helper class... or we can set it as import * as helper from './utils/helper'
import { ENV } from './utils/ENV';  // ENV 


test.describe('SampleRun', () => {

  test('firstRun', async({page}) => {

    await page.goto(ENV.baseURL);   // instead of placing url directly, we call it from env class
     //await page.pause();

    await page.locator(subscriptionLocators.navSignup).click();
    expect(page.getByRole(subscriptionLocators.linkCreateAccount.role,{name:subscriptionLocators.linkCreateAccount.name})).toBeVisible();
    await page.getByRole(subscriptionLocators.linkCreateAccount.role,{name:subscriptionLocators.linkCreateAccount.name}).click();

     //await expect(page).toHaveURL(ENV.baseURL + '/account/register');  --> Regular Expression

    // calling the randomGenerateEmail
    const randomEmail = randomEmailGenerator(testData.user.Email);   // we are passing the test data as a parameter.

    await page.getByRole('textbox', {name : 'full name'}).click();
    await page.getByRole('textbox', {name : 'full name'}).fill("deepak");

    // we actually passing the randomGenerated email here. 
    await page.getByRole(subscriptionLocators.linkEnterEmail.role,{name:subscriptionLocators.linkEnterEmail.name}).fill(randomEmail); 
    

    await page.getByRole('textbox', {name : 'password'}).click();
    await page.getByRole('textbox', {name : 'Sign up'}).fill("12345");

    // verifying the URL
    await expect(page).toHaveURL(ENV.baseURL);

   







  });

});


