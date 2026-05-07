
type  TeacRecipe={
    water:number;
    milk: number
}

class MasalaChai implements TeacRecipe{
    water=100;
    milk=50;
}

//agr type union k sath likh kar hum implement karein gy to error aye ga
//isliye isko ab interface banana hoga

// type cupSize= "small" | "large";

// class chai implements cupSize{
    
// }
 interface cupSize { 
    size :"small" | "large" 
}
class chai implements cupSize{
    size: "small" | "large"="small";
}
// ab aata hai intersection ka concept
type baseChai= {
    teaLeaves: number;
}
type extraChai={masala : number}

type maslaChai= baseChai | extraChai;

const cup : maslaChai ={
    teaLeaves :12,
    masala: 10,
}

//read only values
type config = {
    readonly appName:string,
    version : number
}

const cfg : config= {
    appName :"Fluter App",
    version :1,
}
// cfg.appName="FFFFF";