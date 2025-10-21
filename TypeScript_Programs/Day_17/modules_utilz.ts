
// Rules to follow

// We should use export keyword, before all the variables, functions and classes. So that we can use these items, in other class, just by importing the items. Check modules_utilz file. 

export let appname="Calculator";

export function add(a:number,b:number):number{
    return a+b;
}


export class Formatter
{
    static toUpper(str:string):string{
        return str.toUpperCase();
    }

}

