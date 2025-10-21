import {test, expect, Locator} from "@playwright/test";


test("Verify dropdown is Sorted",async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropDownOptions:Locator=page.locator('#animals>option');  // sorted
    //const dropDownOptions:Locator=page.locator('#colors>option');  // not sorted
    


    //console.log(await dropDownOptions.allTextContents());

    const optionsText:string[]=(await dropDownOptions.allTextContents()).map(text=>text.trim());


    // sort() => Is mutable. bcz when we sorting, it will impact the original version of the array. Means, though we store it in different array, Original gets impacted.
    //const originalList:string[]=optionsText;
    //const sortedList:string[]=optionsText.sort() 

    // To overcome the mutable issue in Sorting.. we have another approach.

    const originalList:string[]=[...optionsText];  // ... is called a spread Operator. When we use the spread operator. It wont change the original array.
    const sortedList:string[]=[...optionsText].sort();  


    console.log("Original list:",originalList);
    console.log("Sorted list:",sortedList);
    
    expect(originalList).toEqual(sortedList);

    //await page.waitForTimeout(5000);
})