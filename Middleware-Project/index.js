const express = require('express');
const app = express();
// const router = express.Router();
// app.use((req, res, next)=>{
//     // console.log("Hello from MiddleWare");
//     console.log(`${req.method} ${req.url}`);
//     next();
// })

// app.use((req, res, next)=>{
//     const d = new Date()
//     console.log(`Date : ${d.getDate()} / ${d.getMonth()}`);
//     console.log(`Time : ${d.getHours()} : ${d.getMinutes()} : ${d.getSeconds()}`);
//     next();
// })

// const mymiddleware = (req, res, next)=>{
//     const d = new Date()
//     console.log(`Date : ${d.getDate()} / ${d.getMonth()}`);
//     console.log(`Time : ${d.getHours()} : ${d.getMinutes()} : ${d.getSeconds()}`);
//     next();
// }
// const myOthermiddleware = (req, res, next)=>{
//     console.log("Second Middleware");
//     next();
// }

// app.use(mymiddleware);

// Router Middleware

// router.use((req, res, next)=>{
//     console.log("Router-Level Middleware");
//     next()
// })

// router.get('/', (req, res) => {
//     res.send("<h1>Home Page</h1>")
// });

// router.get('/about', (req, res) => {
//     res.send("<h1>About Page</h1>")
// });

//app.use('/', router);
//app.use('/test', router);  //http://localhost:3000/test  //http://localhost:3000/test/about test ke andar wale route ke liye middleware chalega. http://localhost:3000/about ke liye middleware nahi chalega.


// app.get('/', mymiddleware, myOthermiddleware, (req, res) => {  // we can also use middleware in specific route. ab ye sirf home page wale route ke liye hi chalega aur about route ke liye nahi chalega.
//     res.send("<h1>Home Page</h1>")
// });
// app.get('/about', (req, res) => {
//     res.send("<h1>About Page</h1>")
// });

app.get('/', (req, res) => {
    res.send("<h1>Home Page</h1>")
});

app.get('/about', (req, res) => {
    res.send("<h1>About Page</h1>")
})
// 404 Error Handling Middleware
app.use((req, res) => {
    res.send("<h1>Error 404: Page not found.</h1>")
})

// Error Handling Middleware
app.use((err, req, res, next)=> {
    console.error(err.stack);
    res.status(500).send('Something broke!');
    next();
})
app.listen(3000, () => {
    console.log('Server running on port 3000');
})