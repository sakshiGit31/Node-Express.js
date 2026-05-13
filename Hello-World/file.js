const fs = require('fs');

// Synchronous File Write: fs.writeFileSync() method ka use karke hum ek file me data ko synchronously likh sakte hain. Iska matlab hai ki jab tak file write operation complete nahi ho jata, tab tak program execution ruk jaega. Agar file already exist karta hai, to uska content overwrite ho jaega. Agar file exist nahi karta hai, to nayi file create ho jaegi aur usme data likh diya jaega.

// sync...Blocking....
//fs.writeFileSync("./test.txt", "Hello Ji");

// Async...Non-Blocking Req        
//fs.writeFile("./test.txt", "Hello Ji Async", (err) => {})

//  ./ => current directory 

/*
READ
const result = fs.readFileSync("./contacts.txt", "utf-8");
console.log(result);
*/

fs.readFile("./contacts.txt", "utf-8", (err, result) => {
    if(err){
        console.log("Error", err);
    }else{
        console.log(result);
    }
});

// sync kuch na na kuch return krega but async return nahi krega and async hmesa callback expect karega.

// fs.appendFileSync("./test.txt", new Date().getDate().toLocaleString());
fs.appendFileSync("./test.txt", ` ${Date.now()} Hey There\n`);

//for copy
fs.cpSync("./test.txt", "./copy.txt");

//for delete
fs.unlinkSync("./copy.txt");

console.log(fs.statSync("./test.txt"));
console.log(fs.statSync("./test.txt").isFile());

// create folders
// fs.mkdirSync("my-docs");

fs.mkdirSync("my-docss/a/b", {recursive: true});



