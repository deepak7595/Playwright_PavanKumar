//// Anonymous Function (Unnamed Function/Nameless Function)

/*
   An anonymous function is a function that does not have a name.
   Instead, it is assigned to a variable, which acts as its name. 
   we can use all the functions which we saw in the previous sections will be applicable to anonymous functions as well.

   Syntax:

   let variable = function(parameters) 
   {
       // function body
   };

   variable(); // Calling the function
*/


//Example 1: Anonymous function --> Basically we store the function in a variable. Rest of the code remains same. 

/*
let msg=function(): string
{
    return "Hello TypeScript";
}

console.log(msg());
*/


// Example 2: Anonymous Function with Parameters

let multiply=function(a:number, b:number):number
{
    return a*b;
}

console.log(multiply(10,20));


