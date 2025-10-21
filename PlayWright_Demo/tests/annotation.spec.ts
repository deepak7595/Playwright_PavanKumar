/* annotations
-----------------
only
skip
fail
fixme
slow
*/

/**
 * These annotations will work for both tests and groups.. Recommanded is to use it on test level
 */

import { test, expect } from '@playwright/test';



//only
test('test1', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});


//skip  ==> Without condition
test.skip('test2', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});


//skip -based on condition
test('test3', async ({ page,browserName}) => {
  test.skip(browserName==='firefox','this test skipped if browser is firfox');
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});

//fail  --> Though, the test gets passed. log shows as in Red color.
test.fail('test4', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});


//fixme  --- It will also skip, since the test is not yet implemented.. we can skip the test from execution by using fixme.. 
test.fixme('test5', async ({ page }) => {
  await page.goto('https://www.google.com/');
  //No assertion
});


//slow
test('test6', async ({ page }) => {
  test.slow();  // triple the default timeout ( default : 30 secs, after tripling: 90 secs)
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google');
});
