import { test, expect, Locator } from '@playwright/test';


test('XPath Demo in Playwright', async ({ page }) => {

  // Launch the URL and maximize window
  await page.goto('https://demowebshop.tricentis.com/');

  // 1. Absolute XPath (Full XPath) - Not recomended
  const logo: Locator = page.locator('//html/body/div[4]/div[1]/div[1]/div[1]/a/img');
  await expect(logo).toBeVisible();  // Expect the logo to be visible
 

  // 2. Relative XPath (Partial XPath)
  const relativeLogo: Locator = page.locator('//img[@alt="Tricentis Demo Web Shop"]');
  await expect(relativeLogo).toBeVisible(); // Expect the logo to be visible


  // 3. XPath with contains() 
  let products: Locator = page.locator('//h2//a[contains(@href,"computer")]'); // Matches with multipe elements
  
  const productsCount :number = await products.count();   //Returns number of computer-related products 
  expect(productsCount).toBeGreaterThan(0);  // Expect the number of computer-related products to be greater than 0

  //console.log(await products.textContent()); //Error: strict mode violation, bcz more than one element found. for single element, we can use this...


  console.log("First Computer product: ", await products.first().textContent());  //-->  its equal of get text method in selenium.. 

  //await products.nth(2).textContent(); ==> by using nth(), we can specify which position, do we want to get the text.
  console.log("N-th Computer product: ",await products.nth(1).textContent());


// return type of alltextcontents is array
  let productTitles:string[]=await products.allTextContents();// getting all the matched products in to an array
  console.log("All computer related product names:", productTitles);   // This will print the values in Array format.


// This loop will works based on Values, So we are using it...  if we use "in" based loop, that will works based on index.
  for(let pt of productTitles)  // Printing product using loop
  {
    console.log(pt);
  }


  // 4. XPath with starts-with()
  const buildingProducts: Locator = page.locator('//h2//a[starts-with(@href,"/build")]'); // Matches with multipe elements
  const count = await buildingProducts.count();
  expect(count).toBeGreaterThan(0);  // Expect the number of build products to be greater than 0


  // 5. XPath with text()
  const registerLink:Locator = page.locator('//a[text()="Register"]');
  await expect(registerLink).toBeVisible(); // Expect the register link to be visible
  
 
  // 6. XPath with last()
  const googlePlusLinkText:string = await page.locator('//div[@class="column follow-us"]//li[last()]').innerText();  /// This will get the last element from the list.
  expect(googlePlusLinkText).toBe('Google+');  // Expect the last social media link to be "Google+"
 

  // 7. XPath with position()
  const twitterText:string = await page.locator('//div[@class="column follow-us"]//li[position()=2]').innerText();
  expect(twitterText).toBe('Twitter'); // Expect the second social media link to be "Twitter"

  // Conditional Operators.

  //input[@id='small-searchterms' or @value='Search store']
  //input[@id='small-searchterms' and @value='Search store']

});