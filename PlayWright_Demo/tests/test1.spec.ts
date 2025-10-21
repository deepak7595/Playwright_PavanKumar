import {test,expect,chromium} from "@playwright/test";


test("Handle multiple tabs without creating context", async ({ page }) => {
  // Open the parent page (already inside default context)
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  // Wait for the child tab to open
  const [childPage] = await Promise.all([
    page.waitForEvent("popup"), // directly listen for popup (new tab)
    page.locator("a:has-text('OrangeHRM, Inc')").click(),
  ]);

  // Log titles
  console.log(await page.title());       // OrangeHRM
  console.log(await childPage.title());  // Human Resources Management Software | OrangeHRM HR Software

  // Assertions
  await expect(page).toHaveTitle("OrangeHRM");
  await expect(childPage).toHaveTitle(
    "Human Resources Management Software | HRMS | OrangeHRM"
  );

  childPage.locator("//button[text()='Allow all']").click();
  childPage.locator("//a[text()='Solutions']").hover();

  await childPage.waitForTimeout(6000);
});