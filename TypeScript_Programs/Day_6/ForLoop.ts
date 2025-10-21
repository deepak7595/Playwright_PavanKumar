// For Loop: A for loop is typically used when the number of iterations is known beforehand.


/* Syntax:

--- 1st step: Initilization execute only once. 
--- 2nd step: Condition check. If true, then execute the statements inside the loop.
--- 3rd step: Incrementation/Decrementation. After executing the statements, it goes to the 2nd step (2nd and 3rd step continous till the condition become false).

for(inilization; condition ; inc/dec)
{
 //statements;
}

*/




//Example 1:  print 1......10
/*
for(let i=1;i<=10;i++)
{
    console.log(i);
    
}
 */


//Example 2: print even numbers between 1---10

//Method1:
/*
for(let i=2;i<=10;i+=2)
{
    console.log(i);
}
*/

//Method2:
/*
for(let i=1;i<=10;i++)
    {
        if(i%2==0)
        {
            console.log(i);
        }
    }
*/

// Example 3: 10 to 1
/*
for(let i=10;i>=1;i--)
{
    console.log(i);
}
*/


//Example4:

/*
let i:number;  //global


for(i=1;i<=5;i++) // here i is local to for loop only if we declare it with let keyword. if we dont use let keyword, then i is global. which we already declared above.
{
    console.log(i);  //1......5  
}

console.log(i);//6  

*/

//Example:
let i:number;

for(i=1;i<=5;i++); // here the for loop has no body, so it will just increment i from 1 to 5 and then exit the loop. And print the value of i after the loop.

console.log(i); //6


