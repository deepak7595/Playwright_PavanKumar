/*
CSS (Cascading Style Sheets) 

html + js+ css

2 types of css locators:

1) absolute CSS locator
2) relative CSS locators



// These are relative CSS locators

tag with id         tag#id    or      #id
tag with class      tag.class   or    .class
tag with any other attribute  tag[attribute=value]  or    [attribute=value]
tag with class and attribute  tag.class[attribute=value]  or  .class[attribute=value]

div>span>a ==> if we provide, then we are stepping down one by one to get "a"
div a => we can directly get the "a", just by providing space in between

page.locator(css/xpath)

*/

import{test,expect,Locator} from "@playwright/test"


// To pass the execution
//await page.waitForTimeout(5000); 

//To download selector hub -> go to chrome, search "chrome web store". from where we can search and download the selector hub. 



test("Verify CSS Locators",async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    // tag#id

    //const searchbox:Locator= page.locator("input#small-searchterms");
    //await searchbox.fill("T-Shirts");

    //await expect(page.locator("input#small-searchterms")).toBeVisible();
    //await page.locator("input#small-searchterms").fill("T-Shirts");
    //await page.locator("#small-searchterms").fill("T-Shirts");


    //tag.class  ==> if we have two portion of classname, we can ignore one of them.

    //await page.locator("input.search-box-text").fill("T-Shirts");
    //await page.locator(".search-box-text").fill("T-Shirts");


    //tag[attribute=value]
    //await page.locator("input[name=q]").fill("T-Shirts");
    //await page.locator("[name=q]").fill("T-Shirts");
    

    //tag.class[attribute=value]
    //await page.locator("input.search-box-text[value='Search store']").fill("T-Shirts");
    await page.locator(".search-box-text[value='Search store']").fill("T-Shirts");


    await page.waitForTimeout(5000); 

})





// Absolute CSS locators. -> This will not be preferred to use.




