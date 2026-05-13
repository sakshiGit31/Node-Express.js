const fs = require("fs");
const os = require("os");

console.log(os.cpus().length);

// Execution top to bottom 
console.log("1");
//Blocking....
const result = fs.readFileSync("contacts.txt", "utf-8");
console.log(result);
console.log("2");


// Default Thread Pool Size = 4
// Max - 8core cpu - 8
