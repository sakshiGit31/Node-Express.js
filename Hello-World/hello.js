// node sirf js ki file ko hi execute karta hain.
// node js hain na wo javascript ka runtime environment hain.

// Modular Programming: jb hm apne pure code base ko chhote chhote modules me divide kr dete hain, jisse code ko manage krna asaan ho jata hain. Har module apne aap me ek independent unit hota hain, jise hum alag se develop aur maintain kar sakte hain. 

// function add(a, b){
//     return a + b;
// }
// console.log(add(5,10));

const math = require('./math');

// console.log("Math Value is", math(2,5));
console.log("Add Function Value is ", math.addFn(2,5));
console.log("Sub Function Value is ", math.subFn(2,5));

/*
const {addFn, subFn} = require("./math")  //destructing

console.log("Add Function Value is ", addFn(2,5));
console.log("Sub Function Value is ", subFn(2,5));

*/




