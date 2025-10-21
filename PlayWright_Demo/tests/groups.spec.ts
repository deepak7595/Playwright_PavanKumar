import { test, expect } from '@playwright/test';

/**
 * in playwright, to make tests in group, we have to use, "describe" test, on top of the testcases. 
 * 
 * To Run the specific group, we need to specify---> npx playwright test tests/grouping.spec.ts --grep groupName --headed
 */

test.describe('Group1',async()=>{
    
    test('Test1', async () => {
        console.log(" this is Test1 ......")
    });


    test('Test2', async () => {
        console.log(" this is Test2 ......")
    });

})


test.describe('Group2',async()=>{
  
    test('Test3', async () => {
        console.log(" this is Test3 ......")
    });

    /**
     * if we want to run only one test, from the group. We have to set the testcase as "only". 
     */

    test.only('Test4', async () => {
        console.log(" this is Test4 ......")
    });

    test('Test5', async () => {
        console.log(" this is Test5 ......")
    });

    test.only('Test6', async () => {
        console.log(" this is Test6 ......")
    });
})






