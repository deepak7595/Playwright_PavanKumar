// Functions is a block of code that performs a specific task. And we call them when we need to perform that task.

//Named Function : A function that is declared with a name.

/* Syntax

function functionName(parameter): returnType 
{
    // block of code
}

functionName();    // calling the function/invoking the function


*/



// Example 1: Named Function with no parameters and no return type
/*
function display():void
{
    console.log("Welcome to typescript");
}

display();   // calling function
*/


// Example 2: Named function with parameters and return type

/*

function addNumbers(x:number, y:number):number
{
    return x+y;                  // returning values should be stored in a variable or should be used directly or printed to the console.

}

//let res:number=addNumbers(2,3);  // Passing values are called arguments. The values passed to the function are called arguments and the variables in the function definition are called parameters.
//console.log(res);


console.log(addNumbers(2,3));  //5
//console.log(addNumbers(1,2,3)); // Compiler Error: Expected 2 arguments, but got 3.
console.log(addNumbers(1)); // Compiler Error: Expected 2 arguments, but got 1.
*/


//Example 3a: Named function with  Rest parameters - same type  -- No return type
// Rest parameters dont restrict the number of values that you can pass to a function. 

/*

function addNumbers(...nums:number[])
{
   let i;   
   let sum:number = 0; 
   
   for(i = 0;i<nums.length;i++) { 
      sum = sum + nums[i]; 
   } 
   console.log("sum of the numbers",sum) 

}

addNumbers(1,2);
addNumbers(1,2,3);
addNumbers(10,20,30,40,50);


Example 3b: Named function with Rest parameters with return type

function addNumbers (...nums:number[]):any
{

    let sum: number = 0;
    for(let i=0; i< nums.length; i++){
        sum = sum + nums[i];


    }
return sum;

}


let summation = addNumbers(1,2,3,4,5, 12, 15);
console.log("Sum of numbers is: ", summation); // Sum of numbers is:  42



*/



//Example 4: Named function with  Rest parameters - multiple types

/*
function findElements(...elements:(number | string)[]):number         ---//(number | string)[] -> this is called union type. It allows the function to accept both number and string types in the rest parameter. We can pass different data types in the rest parameter.
{
    return elements.length;
}

console.log(findElements(3,"john",2,1,"scott")); //5
console.log(findElements(10,20,30,40,50,60,70)); //7
console.log(findElements("abc","xyz")); //2

*/


// Example 5: Named function with Optional Parameters

/*
function displayDetails(id:number, name:string, mailId?:string): void    --// mailId is an optional parameter. It can be undefined if not passed. (?) indicates that the parameter is optional. Optional parameter should be at the end of the parameter list.
{
    console.log("ID:",id);
    console.log("Name:",name);
    if(mailId !==undefined )  ==> // if mailId is passed, then only it will be printed. if not passed, it will not be printed as undefined.
    {
    console.log("Email:", mailId);
    }
}

displayDetails(123,"Scott","scot@gmail.com");
displayDetails(123,"Scott");

*/

// Example 6: Named function with Default Parameters

function calculateDiscount(price:number, rate:number=0.50):void  // if we pass value directly, it called as default parameter. when we are not passing the value, it will take the default value of 0.50. if we pass values, that value will be used instead of the default value.
{
        let discount:number=price*rate;
        console.log("Discount Amount:", discount);
}

calculateDiscount(1000,0.30);
calculateDiscount(1000);






