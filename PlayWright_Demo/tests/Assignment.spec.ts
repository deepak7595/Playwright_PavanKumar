import { test, expect, Locator } from '@playwright/test';
import { table } from 'console';

test('Pagination Table Lab - Print all data from paginated table', async ({ page }) => {
  // Navigate to the page
  await page.goto('https://blazedemo.com/');


let Price:number[]=[];  


await page.locator("select[name = 'fromPort']").selectOption("Boston");

await page.locator("select[name = 'toPort']").selectOption("London");

await page.locator(".btn-primary").click();


const tableRow:Locator =await page.locator("//table[@class='table']/tbody/tr");
const rowCount = await tableRow.count();
console.log(rowCount);


let sum:number = 0;

for(let i=1; i<=rowCount; i++ ){
const value = await page.locator(`//table[@class='table']/tbody/tr[${i}]/td[6]`);
const content = (await value.innerText()).replace('$', '')
Price.push(parseInt(content));
sum = sum + parseInt(content);
}


console.log("Available flights", Price.length)
console.log(Price);
console.log("sum of price", sum);

// Sort the array in ascending order
const sortedPrices = Price.sort((a, b) => a - b);

// Lowest price
const lowestPrice = sortedPrices[0];

// OR directly using Math.min
const minPrice = Math.max(...Price);

console.log("Sorted Prices:", sortedPrices);
console.log("Lowest Price (via sort):", lowestPrice);
console.log("Lowest Price (via Math.min):", minPrice);

for(let i=1; i<=rowCount; i++ ){
const value = await page.locator(`//table[@class='table']/tbody/tr[${i}]/td[6]`);
const content = (await value.innerText()).replace('$', '')
Price.push(parseInt(content));
sum = sum + parseInt(content);
}



});
