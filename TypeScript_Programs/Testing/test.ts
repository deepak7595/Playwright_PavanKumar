 export let myname : string = "Deepak";


export let getDetails = () => {
    console.log("Name is imported");
}


export function add(a : number , b:number): number {
    return a*b;
}

export function makeUpper(a : string): string {
    return a.toUpperCase();
}