/*
An iframe (short for “inline frame”) is an HTML element that allows you to embed another HTML document within the current document. 
Iframes are commonly used to embed external content such as videos, maps, or other web pages (as seen here) into a web page without affecting the parent document.
*/

import { test, expect } from "@playwright/test";

test("frames demo",async ({page})=>{

  await page.goto('https://ui.vision/demo/webtest/frames/');

  //total number of frames present on the page.
  const frames=page.frames();
  console.log("Number of frames:", frames.length)


 //---- Approach 1: using page.frame() ----
  /*const frame=  page.frame({ url:"https://ui.vision/demo/webtest/frames/frame_1.html"}); // for frame approach, we either use name or url


// when we work with frame, if condition is mandatory. if we dont specify, we will get compile time error. Bcz, frame returns either null or frames.
or else, we can give ? as option.  
   
    if(frame)
    {
        await frame.locator("[name='mytext1']").fill("Hello");
        //await frame.fill("[name='mytext1']","Hello");   //  Here we can pass locators and values in same line. 
    }
    else{
        console.log("Frame is not available");
    }
 await page.waitForTimeout(5000);
*/

 // --- Approach 2: Using frameLocator() --- we no need to use if condition. 
  
const inputbox=page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");  // when we use with frame.locator, we can use any of the locator of the frame.
 await inputbox.fill("John");
 await page.waitForTimeout(5000);

})




test.only("inner/child frames demo",async ({page})=>{

  await page.goto('https://ui.vision/demo/webtest/frames/');

  const frame3=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});

  if(frame3){
      await frame3.locator("[name='mytext3']").fill("Welcome");
       const childFrames= frame3.childFrames();
       console.log("Child frames inside the Frame 3:", childFrames.length); // only 1 child frame exist
       const radio=childFrames[0].getByLabel("I am a human");
       await radio.check(); // select radio button
        await expect(radio).toBeChecked();// assertion
   }
    else{
        console.log("Frame 3 is not found..")
    }
     await page.waitForTimeout(5000);

})
