// Example for Not Returning any values from the functions. 
// 
function Sample(): void
{

    console.log("Welcome to TYPESCRIPT");
}

//Sample();

// Since its returning the value, we should define the datatype, and returning value should be stored into a variable.
function summation(a:number, b:number): number
{
let c: number;
c=a+b;
return c;    

}

let sumAmount: number=summation(30, 12);
console.log(sumAmount);




/////  /.*text.*/ ===> wild cart 