import{test, expect, Locator} from '@playwright/test';

test("dropdown assessment", async ({page})=> {
    await page.goto("https://www.bstackdemo.com/");

    await page.getByText("Order by").isEnabled();

    await page.locator(".sort>select").selectOption({value: 'lowestprice'});

    let products:Locator =  page.locator(".shelf-item__title");
    
   console.log(await products.nth(2).innerText());

    //let productList:string [] =(await products.allTextContents()).map(text => text.trim());

//     //console.log( await products.allTextContents());

//     for  (let prod of productList) {

//             console.log(prod);

//     }
    

//    // await page.waitForTimeout(5000);


//    let productPrice:Locator = page.locator(".val");

//    //console.log(await productPrice.allTextContents());

//   let price:string [] = (await productPrice.allTextContents()).map(text=>text.replace('$', '').replace('.00', ''));

// for( let prodpric of price){

// console.log(prodpric);

// }

// await expect(price.length).toBe(productList.length);

// for(let i = 0 ; i < price.length-1; i++){
//     console.log(`${productList[i]} and ${price[i]}`);
// }
// const originalPrice:string[]  = [...price];
// const sortedprice:string[]  = [...price].sort();

// //const lowestProdname = productList[0];
// //const lowestProdprice = sortedprice[0];

// console.log(originalPrice );
// console.log(sortedprice );




//await expect(prodCount).toEqual(pricCount);








});