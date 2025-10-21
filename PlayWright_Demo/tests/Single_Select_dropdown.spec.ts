
import {test, expect, Locator} from "@playwright/test";

// check the drop down has select tag...
test("Single Select Drop down",async ({page})=>{

  await page.goto('https://testautomationpractice.blogspot.com/');

    //1) select option from the drop down ( 4 ways)

    //await page.locator('#country').selectOption('India');   // visible text
    //await page.locator('#country').selectOption({value:'uk'});   // by using value attribute
    //await page.locator('#country').selectOption({label:'India'});   // by using label
    //await page.locator('#country').selectOption({index:3});   // by using index
    
    
    //2) check number of options in the dropdown(count)
    const dropdownOptions:Locator= page.locator('#country>option');
    await expect(dropdownOptions).toHaveCount(10);


    //3) check an option present in the dropdown

    //(await dropdownOptions.allTextContents())  -> This section is returning the arrray
    //map(text=>text.trim()) -> this section, we trimming the unwanted spaces, and 
    const optionsText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());   
    console.log(optionsText)
   //const optionsText:string[]=await dropdownOptions.allTextContents();  --> This contains the all content all together.. Not the values... so we cant perform toContains methods on this. 
    expect(optionsText).toContain('Japan'); // Check if the array contains "Japan", bcz that variable already contains the values.. 


    //4) printing options from the drop down
    for(const option of optionsText)
    {
        console.log(option)
    }


    await page.waitForTimeout(3000);
})