// 🔎 Type Narrowing in TypeScript

// Type narrowing ka matlab hai ke TypeScript runtime checks ki madad se 
// kisi variable ke possible multiple types mein se exact type identify kar
//  leta hai, taa ke aap safely us type ke methods/properties use kar sako.

// Ye zyada tar Union Types (|) ke sath use hoti hai.
function getChai(kind : string | number){
    if( typeof kind === "string"){
        return `Making : ${kind} chai....`
        //ab is ko pata hai k ye string hai isliye iske string k methods mein
        //use kar sakta hun like chatAt, concat, indexOf
    }
    else {
    return `Chai Order : ${kind.toFixed(2)}`
    }
    //ab isko pata hai ye integer hai isliye main iske methods use kar sakta hun
    //like toString valueOf etc....
}

function serveChai(msg?: string){
    if(msg){
        return `Message : ${msg}`
    }
    return "serving default Masala Chai"
}
//exhaustive checks
function orderChai( size: "small" | "medium" | "large"){
    if(size ==="small"){
        return "serive cutting chai"
    }
    else if(size === "medium" || "large"){
        return " serving medium and large chai"
    }
    return `size orer ${size}`;
}

//🔎 Note: Jitny typescript k checks hain jo k type check karty hain
//instanceOf  typeOf un sabhi ko use karna guardRails hain

class KulhadChai{
     serve(){
        return "cutting KulhadChai";
    }
}
class Cutting{
    serve(){
        return "serving Cutting Chai";
    }
}

function serve (chai : KulhadChai | Cutting){
    if (chai instanceof KulhadChai)
        return chai.serve();
    else{
        return "Cuttin Chai"
    }
}

type chaiOrder={
    type:string,
    sugar: number,
}

function isChaiOrder(obj :any): obj is chaiOrder{
    return(
        typeof obj ==="object" &&
        typeof obj.type ==="string" &&
        typeof obj.sugar==="number"
    )
}

function serveOrder(item: chaiOrder | string){
    if(isChaiOrder(item)){
        return `serving ${item.type} chai with ${item.sugar}`
    }
    return `serving custom chai : ${item}`
}
type MasalaChai= {type: "masala" , spiceLevel: number};
type GingerChai= {type: "ginger" , spiceLevel: number};
type ElaichiChai= {type: "Elaichi" , spiceLevel: number};

type chai= MasalaChai | GingerChai | ElaichiChai
function MakeChai(order : chai){
    switch(order.type){
        case "masala":
            return "masala"
            break;
        case "ginger":
            return "Ginger"
            break;
        case "Elaichi":
            return "elaichi"
    }
}






