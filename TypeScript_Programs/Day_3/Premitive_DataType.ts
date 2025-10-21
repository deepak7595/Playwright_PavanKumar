/*
1) Premitive Data Types(Built-in) => It allows us to store single at a time.

Number
String
Boolean
Null
Undefined
Any
Union Type
Void


2) Non-Premitive Data Types(Objects) => Allows us to store Group of objects or Values. {this is called collections in other programming languages}

Array
Class
Function
Interface
Touple etc..

*/

// 1. NUMBER TYPE
// Represents both integers and floating-point numbers

/*
let age:number=25;
let price=25.5;
let big=4234234234;

console.log("Age:",age);    // Age: 30  ==> To concatinate, we should use ","
console.log("Price:",price);
console.log("Big Number:",big);

console.log(typeof(age))  ===> It helps to find, what datatype it is. We can provide braces or not. Results will be same. 
console.log(typeof age)
*/

// 2. STRING TYPE
// Represents textual data

// String can be defined in 3 different ways, 

/*
1. SingleQuote ('') 
2. DoubleQuote (" ")
3. Backtick(``)
*/
/*
let firstName:string="John";
let lastName:string='Kenedy';

//console.log("Hello",firstName,lastName);  // Hello John Kenedy.


let greeting:string=`Hello ${firstName} ${lastName}`; ==> Here we combine two varaibles into another variable. 
console.log(greeting);
*/

// 3. BOOLEAN TYPE
// Represents true/false values

/*
let isStudent:boolean=true;
let hasJob:boolean=false;

console.log("Is Student?",isStudent);    // Is Student? true
console.log("Has Job?",hasJob );
*/

//4. NULL & UNDEFINED
// Special types for absence of value, whenever the values are absence. Once Null Defined, then values cant be changed for the variable.
/*
let emptyValue:null=null;
let notAssigend: undefined=undefined;

console.log(emptyValue)
console.log(notAssigend)

let price:number;
console.log(price); //undefined
*/


// 5. ANY TYPE
//loses TypeScript benefits, by using this, we can assign different data type values for the already variable. 
/*
let value:any="Welcome";
console.log(typeof(value))

value=100;
console.log(typeof(value))

value=true;
console.log(typeof(value))

console.log(value);
*/

// 6. UNION TYPE - Combine multiple types.

// only specified data types are allowed.
/*
let id:number | string | boolean;

id="ABC123";
console.log(id);

id=12345
console.log(id);

id=true
console.log(id);
*/


// 7. VOID TYPE
// Used for functions that don't return anything

/*
function show():void
{
    console.log("Welcome");    
}

show();
*/


/*
DEFINING FUNCTIONS:
-------------------
If function doesn't return anything, we should define "VOID"

function sum(): void
{
Console.log(20+30);
}


If function returns anything, we should define "Return"
function sum(): number
{
return(20+30);
}



*/



function sum(x:number, y:number):number
{
    return(x+y);
}

let res:number=sum(10,20);

console.log(res)
