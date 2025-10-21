// Increment   ++
// Decrement  --

let x:number=10;

//x++;    //post increment    //x=x+1;
//console.log(x); //11


//++x;   // pre-increment
//console.log(x); //11


// Increment usually add +1 with the actual value. But when we assigning the value into some other variable, Post and Pre Increment plays major role. When we do post increment the value will not be included +1. Actual values will be assigned. When we do pre increment, Incrementation will happen and the value will be assigned to the varaiable with the updated value.

//Example Below,

/*
let res:number=x++;
console.log(res); //10
console.log(x); //11
*/

/*
let res:number=++x;
console.log(res); //11
console.log(x); //11
*/

/*
x--;  // post decrement
console.log(x); //9
*/

/*
--x;  // pre decrement
console.log(x); //9
*/

/*
let res:number=x--;

console.log(res); //10
console.log(x); //9
*/

let res:number=--x;

console.log(res); //9
console.log(x); //9





