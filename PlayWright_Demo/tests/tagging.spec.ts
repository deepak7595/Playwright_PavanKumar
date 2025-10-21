/*
1. Run all sanity tests:
    npx playwright test tests/tagging.spec.ts --grep "@sanity" 


2. Run all regression tests:
    npx playwright test tests/tagging.spec.ts --grep "@regression"

3. Run tests which are belongs to both sanity & regression
// when we want to execute the script which has the tags of both sanity and regression. 
npx playwright test tests/tagging.spec.ts --grep "(?=.*@sanity)(?=.*@regression)"  

(?=.*@sanity)  -> check sanity exits
(?=.*@regression)  -> check regression exits

(?=.*@sanity)(?=.*@regression)

4. Run tests belongs to either sanity or regression.
    npx playwright test tests/tagging.spec.ts --grep "@sanity|@regression"

5. Run sanity tests which are not belongs to regression (special case)
    npx playwright test tests/tagging.spec.ts --grep "@sanity" --grep-invert "@regression"


6. We can also set it in Configuration file too
    


*/
import { test, expect } from '@playwright/test';

//Approach 1: To declare Tag
//  we can place the tag, before or after the test description

/*
test('@sanity @regresion Check title of the home page', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});
*/

//Approach 2: To declare Tag {Preferred One}
//  we can place the tag, before or after the test description

test('Check title of the home page',{tag:'@sanity'}, async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});


test('Check navigation to Store page',{tag:'@regression'}, async ({ page }) => {
 await page.goto('https://www.google.com/');
  await page.locator("text='Store'").click();
  await expect(page).toHaveTitle('Google Store for Google Made Devices & Accessories');
});


// Multiple tags allowed via array format. 
test('Check top recommendations',{tag:['@sanity','@regression']}, async ({ page }) => {
 await page.goto('https://www.google.com/');
  await page.locator("text='Store'").click();
  await expect(page.locator("text='Our Top Recommendations.'")).toHaveText('Our Top Recommendations.');
});


