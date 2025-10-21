import { test,expect } from '@playwright/test';

/**
 * By default, we have the parellel execution Option in Config file... 
 * 
 * if its True -> Execution happens in parellel way.
 * if its False -> Execution happens in sequantial way. 
 * 
 * in Parellel execution, we Required "Workers" --> workers will be assigned based on how many tests are present, if we dont declare the workers in Config file.  But if we declare the workers in Config file, than that workers will be assigned.. 
 * And Max count of the worker is "5".
 * for serial, then the workers are always "1"  --> By default, 1 worker will be assigned for serial execution. 
 */



/**
 * if we declare in here, though we already declared in config file, those will be overridden. 
 * test level configuration gets the advantage. 
 */

//test.describe.configure({mode:'serial'})
//test.describe.configure({mode:'parallel'})


/**
 * we can allocate the workers in run time.
 * 
 * Example: npx playwright test hooks.spec.ts --workers=4
 * 
 *This will override the count which declared in Config file. 
 */

test.describe('group1', () => {

    test('Test1', async ({ page }) => {
        console.log(" this is Test1 ......")
     });

    test('Test2', async ({ page }) => {
        console.log(" this is Test2 ......")
     });

    test('Test3', async ({ page }) => {
        console.log(" this is Test3 ......")
    });

    test('Test4', async ({ page }) => {
        console.log(" this is Test4 ......")
    });


    test('Test5', async ({ page }) => {
        console.log(" this is Test5 ......")
    });


});




