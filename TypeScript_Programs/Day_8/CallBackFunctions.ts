//A callback function : A function passed as an argument to another function and executed later. 


// simple syntax of  function

// function abc (a:number, b:number) //parameters
{
    // Statements
}

// abc(10,20); // Arguments



// Simple syntax of call back function

// function abc (a:number, b:number, callback:any) //parameters == > Receiving the callback function as a parameter
// {
// Console.log(a+b);
// callback(); // executing the callback function
// }

//callback function
// xyz(){}

// abc(10,20,xyz); // Arguments  ==> passing the callback function as an argument to the main function.





//Example 1:

/*
//Function that takes callback function as an parameter
function greet(name:string,callback:(message:string)=>void)
{
    console.log(name);
    callback("Hello");  // executing the callback function
}



//callback function
function showMessage(message:string)
{
    console.log(message);
}

//calling the function by passing the callback function
greet("John",showMessage); 

*/


//Example2:

function sum(a:number,b:number,callback:(result:number)=>void)
{
    let result=a+b;
    callback(result);
}


//callback function
function displayResult(result:number):void
{
    console.log(result);
}


sum(10,20,displayResult); 