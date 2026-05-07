// --- Part 1: Basic Interface & Optional Properties ---
interface Chai {
  flavor: string;
  price: number;
  milk?: boolean;//Optional Property
}

const masala: Chai = {
  flavor: "masala",
  price: 30,
};

// --- Part 2: Readonly Properties & Call Signatures ---
interface Shop {
  readonly id: number;//Readly cannot be change 
  name: string;
}

const s: Shop = { 
    id: 1, 
    name: "Chaicode caffe" 
};

//Call Signature
interface Multiplier {
  (num: number): number;
}
// 1.(num: number): Isay kehte hain Parameter Definition. Ye TypeScript ko bata 
// raha hai ke "Bhai, jo bhi function is interface ko use karega, 
// usay ek number input ke taur par lazmi lena hoga."

// 2. : number (brackets ke bahar): Ye hai Return Type. Iska matlab hai ke 
// function ko har haal mein ek number hi wapas (return) karna hoga.
const double: Multiplier = (n) => n * 2;

interface TeaMachine {
  start(): void;
  stop(): Number;
}

// --- Part 3: Interface Methods ---
const machine: TeaMachine = {
  start() {
    console.log("start");
  },
  stop(){
    console.log("stop");
    return 4
  },
};
// --- Part 4: Index Signatures ---
interface ChaiRatings {
  [flavor: string]: number;
}

//1. /flavor: Ye sirf ek placeholder naam hai (aap yahan key ya name bhi likh 
// sakte hain). Ye batata hai ke "Property ka naam" kya represent kar raha hai.

//2. : string: Ye batata hai ke property ka naam (key) hamesha Text (String) hoga.

//3. ]: number: Ye batata hai ke us property ke andar jo "Rating" hogi,
//  wo hamesha Number hogi.

const ratings: ChaiRatings = {
  masala: 4.5,
  ginger: 4.5,
  elichi: 5.0
};

// --- Part 5

// --- Part 5: Declaration Merging ---
interface User {
  name: string;
}

interface User {
  age : Number
}

const b: User = {
  name: "Hitesh",
  age: 42,
};

// --- Part 6: Multiple Interface Inheritance (New) ---
interface A {
  a: string;
}

interface B {
  b: string;
}

interface C extends A, B {
    a:" a is a ",
    b:"b is b",
}