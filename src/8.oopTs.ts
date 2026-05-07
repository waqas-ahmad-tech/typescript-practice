// class Chai {
//     flavour: string;
//     price: number
// //TypeScript mein jab aap class ke andar properties define karte hain,
// //  toh aapko unhein foran koi value deni parti hai ya phir 
// // constructor ka istemal karna parta hai.
// //Otherwise Typescript jo hai wo error dainy lag jata hai
//     constructor(flavour: string, price:number){
//         this.flavour = flavour
//         this.price = price
//     }
// }

// const masalaChai = new Chai("masala", 60)
// masalaChai.flavour = "masala"



                                    //Access Modifier 


class Chai{
    public flavor:string ="Masala";
    private secretMasala  ="Cardamom";
    reveal(){
        return this.secretMasala;
    }
}

const chai =new Chai();
chai.reveal;

class Shop{
    protected name="Waqas Ahamd";

}
class Branch extends Shop{
    getName(){
        return this.name;
    }
}
//Private Variables ko initilaize karne ka best tariqa
class Walet{
    #balace = 100;
    getBalance(){
        return this.#balace;
    }
}

const w=new Walet();
