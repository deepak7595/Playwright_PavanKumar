//object - object contains properties and behaviour.  --> Its generic term
// object contains variables & methods  --> Its suitable for java and Python
// object is collection of key and value pairs. --> Its suitable for JS and TS

//Ex:

// employee --name, desig, sal, dep
//              bonus(), getemdetails(), setdetails()

// Object   // (Properties or Variables)
//student - name, sid,grade
            // getdetails(), setdetails() ==> (Behaviour or Methods)


// Different ways to create an oject in JS/TS //
// 1. using 'object' type - Directly define the values for variable (JS/TS)
// 2. Inline Type Object - We also define the datatype of the keys (TS)
// 3. Using type aliases (TS)
// 4. Using the classes (JS ES16/TS)   === > Mostly used one in Current Market.



// 1. using 'object' type - Directly define the values for variable.  Applicable for both TS and JS
// The TypeScript 'object' type represents all values that are not in primitive types.

/*
// if we specify object type, then we cannot access the properties of the object. so better to avoid using 'object' type.

let employee:object ={ 
    name:"John", 
    age:30, 
    salary:50000, 
    job:"Engineer" 
}
    */
// when we create function inside the object, that we call it as Methods.
// this keyword is representing the current object.
let employee ={ 
    name:"John", 
    salary:50000, 
    job:"Engineer",
    getDetails:function():string{
        //console.log(this.name,this.salary,this.job);
        return `${this.name} is a ${this.job} earning ${this.salary}`;
    } 
}


console.log(typeof employee); //object

//accessing object - appraoch 1 ( using dot notation)
console.log(employee.name,employee.salary,employee.job); //John 50000 Engineer
console.log(employee.getDetails()); //John is a Engineer earning 50000


//accessing object - appraoch2 (using braket and Double Quotes notation)
console.log(employee["name"],employee["salary"],employee["job"]); //John 50000 Engineer
console.log(employee["getDetails"]()); //John is a Engineer earning 50000 {Make sure () is used outside of the square brackets.}

//Modify the value
employee.job="Manager";   //employee["job"]="Manager";
console.log("Modified job is:", employee.job); // Manager

//==============================================================================================================

// 2. Inline Type Object - We also define the datatype of the keys (TS)

let studenta:{
    name:string,
    age: number,
    grade: string,
    getSummary: ()=>string
} =
{
    name:"Scott",
    age:15,
    grade:"A",
    getSummary: function()
            {
            return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
            }
}

console.log(studenta.getSummary()); //Scott is 15 years old and scored grade A


// Problem with Inline Type object: Need to repeat structure for every object. Example Student1, Student2...To overcome we have use Alias. {3rd Approach}

let student1:{
    name:string,
    age: number,
    grade: string,
    getSummary: ()=>string
 } =
 {
    name: "Marry",
    age: 16,
    grade: "B",
    getSummary: function () {
      return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
}
 };
 console.log(student1.getSummary()); // Marry is 16 years old and scored grade B

 //=======================================================================

 // 3. Using 'type' aliases (TS): allows creating a new name for an existing type

//Example 1:

type Product={
    name: string,
    price: number,
    getInfo: ()=>string
};


let book1:Product=
{
    name:"Learn java",
    price: 300,
    getInfo: function(){
        return `${this.name} costs ${this.price}`;
    }
}

let book2:Product=
{
    name:"Learn Python",
    price: 500,
    getInfo: function(){
        return `${this.name} costs ${this.price}`;
    }
}

let book3:Product=
{
    name:"Learn JS",
    price: 600,
    getInfo: function(){
        return `${this.name} costs ${this.price}`;
    }
}

console.log(book1.getInfo()); //Learn java costs 300
console.log(book2.getInfo()); //Learn Python costs 500
console.log(book3.getInfo()); //Learn JS costs 600


// Example 2: Combininga Two Types, and make it as one.

type Personal={ 
            name:string, 
            age:number
        };
type Contact={
            email:string,
            phone: number
}

type Candidate =Personal & Contact &
{
    getContactInfo:()=>string;
}

let cand:Candidate={
    name:"Scott",
    age:25,
    email: "abc@gmail.com",
    phone: 1234567890,
    getContactInfo: function(){

        return `${this.name} can be contacted at ${this.email} or ${this.phone}`;
    }
}

console.log(cand.getContactInfo()); //Scott can be contacted at abc@gmail.com or 1234567890





// ==================================================
// 4. Using the classes (JS ES16/TS)

// Class can have multiple methods`

class Person{
    ssn:string;
    firstName:string;
    lastName:string;
    


// Creating Constructor to assign the Class Variables..
// constructor never return anything.
// It invokes as soon as we create object.

constructor(ssn:string,firstName:string,lastName:string)
{
    this.ssn=ssn;  // Assigning Constructor to class variable. So we explicitly using this keyword.
    this.firstName=firstName;
    this.lastName=lastName;
}

//Method 1
getFullName():string{

    return `${this.firstName} ${this.lastName}`;
}

//Method 2: where we are calling the method 1 too
getDetails():string{
    return `SSN: ${this.ssn}, Name: ${this.getFullName()}`;
}

}

//object creation, we passing the values. 
let person1=new Person('1121233333','John','Kenedy');
console.log(person1.getDetails());


let person2=new Person('22222222','David','D');
console.log(person2.getDetails());

let person3=new Person('5555555','Scott','S');
console.log(person3.getDetails());
