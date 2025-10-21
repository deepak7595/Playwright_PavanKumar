import { test, expect, Locator, Page, chromium } from "@playwright/test";

test("datePicker", async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://www.irctc.co.in/nget/train-search");
  if (await page.locator(".btn-primary").isEnabled()) {
    await page.locator(".btn-primary").click();
  }
  const title = await page.title();
  console.log(title);
  const text = await page.locator(".heading-font").innerText();
  console.log(text);

  

  let targetmonth = "November";
  let targetYear = "2025";
  let targetDate = "2";

 

  while (true) {
    await page.locator("//p-calendar[@formcontrolname='journeyDate']").click();
  const actualDate = await page.locator(".ui-datepicker-header").innerText();
  let [month, year] = actualDate.match(/[a-zA-Z]+|[0-9]+/g) || [];

  console.log("Month:", month); // "September"
  console.log("Year:", year); // "2025"
    if (month === targetmonth && year === targetYear) {
      await page.locator(`//table/tbody/tr/td/a[text()='${targetDate}']`).click();
      break;
    } else {
     await page.locator(".ui-datepicker-next").click();
    }
  }
  const jDate = await page.locator("//p-calendar[@formcontrolname='journeyDate']").textContent();
  console.log(jDate);
});
