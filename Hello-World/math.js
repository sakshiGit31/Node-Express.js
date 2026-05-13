function add(a, b){
    return a + b;
}
// module.exports = add; // export kr diya add function ko, jisse hum is function ko kisi aur file me use kar sake.

function sub(a, b){
    return a - b;
}

module.exports = { 
    addFn: add,
    subFn: sub,
};

    // OR

module.exports = { add, sub }; // prefer this way 


/*  

WRONG WAY TO EXPORT (dono saath mein export nahi kr sakta hain.)

 agar hum is tarah se export karte hain to sirf sub function hi export hoga, add function export nahi hoga.
 module.exports = add;
 module.exports = sub; // agar hum is tarah se export karte hain to sirf sub function hi export hoga, add function export nahi hoga.


 ANOTHER WAY TO EXPORT

 exports.add1 = (a, b) => a + b; // add1 is a property hain jaruri nahi ki waha addFn likhna hi pade, hm add1 bhi likh skte hain, ye hmari choice hain ki hm apne function ko kis naam se export karna chahte hain, bas ye jaruri hain ki us naam se hum us function ko import bhi karein.

 exports.sub2 = (a, b) => a - b; // sub2 is a property
*/
