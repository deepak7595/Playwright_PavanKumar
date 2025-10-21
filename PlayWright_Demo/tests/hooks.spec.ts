import { test, expect } from '@playwright/test';


/**
 * Hooks helps, how and when the testcase needs to be executed. by using the hooks, we define those. 
 * @pre-condition and @post-condition. How many works are involves in Execution, thats also considered. 
 * 
 * @beforeEach --> Will execute before each the tests 
 * @afterEach --> will execute after each the tests
 * @beforeAll --> will execute once before all 
 * @afterAll  --> Will execute once After All
 */

test.beforeAll('BeforeAll', async()=>{
    console.log("this is Before All......")
})

test.afterAll('AfterAll', async()=>{
    console.log("this is After All......")
})



test.beforeEach('Beforeach',async()=>{

    console.log("this is Before each....")

})

test.afterEach('Aftereach',async()=>{

    console.log("this is After each....")

})


test('Test1', async () => {
     console.log(" this is Test1 ......")
});

test('Test2', async () => {
    console.log(" this is Test2 ......")
});




