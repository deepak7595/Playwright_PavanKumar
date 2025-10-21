// TS is Statically Typed Programming Language


/*TSX command is prefer to Run TypeScript. 
Node command is Prefer to Run JavaScript.*/  //==> Node should not be used, when we specify data type in TypeScript. 

//when we specify dataType in TypeScript that would be good, if we dont specify, then it may behave different in some cases. it may show compile time error, but it will execute.

/*
let data:number=10;   //number
data="Ten";  // Compile time error
console.log(data);
*/


//Type Script is Type Safty, we can't assign different datatype for the already declared variable. But we can assign different datatype for the already defined variable in JavaScript.

let num1:string="5";
let num2:number=3;

const result: number = num1+num2;  //Compile Time Error: Type 'string' is not assignable to type 'number'
console.log(result);



// JS is Dynamically Typed Programming Language
let age = 30;
age = "Thirty"
console.log(age);

// This wont give any compile time error. 