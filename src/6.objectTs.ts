const uesrname={
    name:"Waqas Ahmad",
    age:21,
}
uesrname.age=12;
// uesrname.age="Waqas";
//yar is mein aik aur chez hai k infer kya hota hai wo bhi yaad rakhna hai okay 

type Item={
    name:string,
    quantity:number
}
type Address={
    street:string,
    pin:number,
}
type order={
    id:string,
    items: Item[],
    address: Address[]
}
//aksar hum data type define karty hain aik tareeqy sy lakin osko use
//bht sy tareeqo sy karty hain object specially object mein
//is mein Partail aur Reqiored ki example zaror karni hai

//Partail Keyword
//  type Chai={
//     name: string,
//     price: number,
//     isHot: boolean,
//  }

//  const updateChai= (update : Partial<Chai>)=>{
//     //partail ka matlab hai k chai object mein koi aik bhi proprety chahiye
//     console.log("update chai", update);
//  }
// updateChai({price:25});
// updateChai({price:25});
// updateChai({price:25});

// type Chai = {
//   name?: string,
//   price?: number,
//   isHot?: boolean,
// }

// // Required ka use
// const makeFullChai = (chai: Required<Chai>) => {
//   // yahan chai ki sari properties dena zaroori hai
//   console.log("Full chai:", chai);
// }

// // ❌ Error (kyon ke sari properties nahi di)
// makeFullChai({ price: 25 });

// // ✅ Correct
// makeFullChai({
//   name: "Doodh Patti",
//   price: 120,
//   isHot: true
// });
 
//Pick keyword

// type Chai = {
//   name?: string,
//   price?: number,
//   isHot?: boolean,
// }

// type basiChaiInfo= Pick<Chai, "name" | "price">;
// const chaiInfo = (info: basiChaiInfo)=>{
// console.log(chaiInfo);
// }
// chaiInfo({name: "Waqas"});

