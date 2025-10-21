// Exercise : 2
//----------------


function calculator(a:number, b:number, operator:string):number | string {

    switch(operator)
    {
        case 'add':
        return a+b;
       
//
        case 'sub':
        return a-b;
       

        case 'Mul':
        return a*b;
       

        case 'div':
        return a/b;
       

        case 'per':
        return a%b;
       

        default:
            return "invalid Operator" ;

    } 
        
}

console.log(calculator(3, 5, "abc"));



//1) Store an array of fruits (apple, banana, mango) in a const and print the second fruit.

const fruits = ["Apple", "Mango", "Banana"];
console.log(fruits[1]);


//2) Create an array of 3 products (id, name, price) and pass it to a function that prints product names.

const  Sample = [
    {id : 3, name : "Mango",  price : 45},
    {id : 4, name : "Apple",  price : 55},
    {id : 5, name : "banana",  price : 60}
]


function priceOfFruit(){
    console.log(Sample[0].price);
    console.log(Sample[1]);

}

priceOfFruit();

// 3) Write a const function getAverage that takes an array of numbers and returns the average.


const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let avg = 0;

function getAverage(): void 
{
    for(let a of num){
         avg = avg + a;                 
    }
    console.log("average of the array is", avg/num.length);
}

getAverage();


// 4) Store an array of login users (username & password) in const, and write a function that prints Testing login for <username>.

const loginUser = [ ["ABC", 123], ["DEF", 456], ["GHI", 789]];

function printloginUser() {
//       for (let i = 0; i < loginUser.length; i++) {
//     const username = loginUser[i][0];
//     const password = loginUser[i][1]; // get the username
//     console.log(`Testing login for ${password}`);
//   }

    for (let a of loginUser){
        const username = a[0];
        const password = a[1];
        console.log(`Testing login for ${username}`)
    }
}
        



printloginUser();
 

