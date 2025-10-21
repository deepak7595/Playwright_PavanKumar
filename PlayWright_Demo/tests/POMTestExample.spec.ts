import {test, expect} from '@playwright/test'


// we have to import the pageobject classes

import {loginPage} from '../pages/loginPage'  // file name and file location
import {homePage} from '../pages/homePage'
import {cartPage} from '../pages/cartPage'


test('user login and add product', async ({page}) => {
    await page.goto("https://www.demoblaze.com/index.html");


    // To call the functions, which we created in Page classes, we have to create the obj for the classes

    

    // LoginPage
    const loginpage = new loginPage(page);  // constructors will be invoked when creating object. So we pass "page" as parameter to invoke constructor. 
    await loginpage.performLogin("Deepak7595", "Deepak7595");


    //HomePage
    const homepage = new homePage(page);
    await homepage.searchProduct("Iphone 6 32gb");
    await homepage.addToCartBtn();
    await homepage.addToCartLink();

    // CartPage
    const cartpage = new cartPage(page);
    const isProductExistInCart = await cartpage.checkProduct("Iphone 6 32gb");
    //expect(isProductExistInCart).toBeTruthy();
    expect(isProductExistInCart).toBe(true);
    

    


})