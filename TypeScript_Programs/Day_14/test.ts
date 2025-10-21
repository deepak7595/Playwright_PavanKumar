class myInfo{
    readonly name:string;
    age:number;
    email?:string;
    static schoolName:string = "st.Joseph's Hr & Sec school";


    constructor(sn:string, sa:number, se?:string)
    {
        this.name  = sn ;
        this.age = sa;
        this.email = se;
        }

     getinfo() : void {
        
        if (this.email == undefined) {

                   console.log(`My name is ${this.name} and my age ${this.age} and my email id is ${this.email}`);
            
        } else {
            
        }
        console.log(`My name is ${this.name} and my age ${this.age}`);
        console.log(myInfo.schoolName);
    }





    static changeSchoolName(newName: string) : void{
        myInfo.schoolName = newName  ; 
    }

}

let d = new myInfo("deepak", 30, "Deepak444");
d.getinfo();

myInfo.changeSchoolName("Kovalam School");


// let a = new myInfo("deepak", 30);
// a.getinfo();

console.log("Post change");
d.getinfo();



