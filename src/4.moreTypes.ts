let response:any= "42";
//Forceful type assertion
let numericLength:number =(response as string).length;
//type assertion
const inputElement = document.getElementById("user ID") as HTMLInputElement

//any vs unknown

let value :any
value = "waqas"
value =12
value=[1,2,3]

value.toUpperCase()

let unknowValue :unknown
unknowValue = "waqas"
unknowValue  =12
unknowValue =[1,2,3]

//for unknown we wil use type guards
if(unknowValue ==="string"){
    unknowValue .toUpperCase()
}

type Role = "admin" | "user" | "superadmin"

function redirectBasedOnRole(role:Role): void{
    if(role==="admin"){
        console.log("Redeirecting to Admin Dashbaoard");
        return;
    }
    if(role==="user"){
        console.log("Redeirecting to user Dashbaoard");
        return;
    }
    role;
}
//What never function do iske baary mein research karni hai
function neverReturn():never{
    while(true){}
}