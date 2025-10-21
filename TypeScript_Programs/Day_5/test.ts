/*
marks 90 to 100 = A
marks 80 to 90 = B
Marks 60 to 80 = C

below 35 = fail



*/

let mark:number = 82;

if(mark<=100 && mark>= 90){
console.log("Grade A");
}
else if(mark<=90 && mark>= 80){
console.log("Grade B");
}
else if(mark<=80 && mark>=60 ){
console.log("Grade C");
}

else{
    console.log("Fail");
}