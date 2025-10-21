function greet(name: string) : string;
function greet(age: number) : number;
function greet(isMarried: boolean) : string;




function greet(input : string | number | boolean):string | number | boolean
{
  if (typeof input === "string"){
    return (`My name is ${input}`)
  }
  else if (typeof input === "number"){
    return (`My age is ${input}`);
  }
else {
    return (`I'm married, ${input}`);
}

}


console.log(greet("Deepak"));
console.log(greet(29));
console.log(greet(false));