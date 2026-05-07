// 1️⃣ Union Type (|)
//iska matlab hai aik variable multiple specific types ya values mein kisi aik mein ho sakta hai 
//example 1
let id: string | number;
id='1';
id=1;
// id=true; is jaga pr error aa jaye ga 
//example 2
let apiRequestStatus : "pending" | "success" | "error" = "success";
console.log(apiRequestStatus);

// 2️⃣ Any Type

// Any ka matlab: “Type checking band karo.”

// TypeScript us variable par koi rule apply nahi karega.

let data: any;
data='1'
data=2
data=false
data=[]
data={}