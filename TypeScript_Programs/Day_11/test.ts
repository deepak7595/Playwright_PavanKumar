let num:number [] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];








let greaterAmounts =num.filter (function (num)  {

return (num > 3);

});





 console.log("Even numbers:", greaterAmounts);
 console.log(greaterAmounts.toString());


 console.log("Simplest way");

 let simple = num.filter(  (num)=> num>3  );
 console.log("simple way", simple.toString());


