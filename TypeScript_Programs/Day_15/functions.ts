//using function without stored. we pass values also. Its called inline function. 

const result = ((a:number , y:number ): number => a*y)(5, 7);

console.log(result)



// create const variable which will give day month year complete date in englishformat and random email.

const today:Date = new Date();

const dates = {
    name: "test",
    extension : "@gamil",
    randomDate: Date.now(),
    day:today.getDay(),
    month:today.getMonth(),
    year:today.getFullYear(),
    englishDate: function () : string {
        return `${this.day}`
    },
    email: function () : string {
        return `${this.name}${this.randomDate}${this.extension} `
    }

}

console.log(dates.englishDate());  // when we call functions braces are important.
console.log(dates.day)
console.log(dates.email()) // for others, we no need to put braces. /



// if we have varibales in class.. 
// we have to initilize the variable just by constructor. Its important. 


