const fs = require("fs");

console.log("1");
// Non-Blocking
fs.readFile("contacts.txt", "utf-8", (err, result) => {
   console.log(result);
})
console.log("2");
console.log("3");
console.log("4");
console.log("5");
console.log("6");