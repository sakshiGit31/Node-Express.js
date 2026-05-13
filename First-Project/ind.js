const express = require('express')
const app = express()

app.listen(5000, () => {
    console.log('Server started on port 5000');
})

// return Object
// app.get('/', (req, res) => {
//     res.send(
//         {
//             name: "Sakshi Bharti",
//             age: 25
            
//         }
//     )
// })
// return Array
// app.get('/', (req, res) => {
//     res.send(
//         ['Apple','Banana','Mango'] 
//     )
// })

// Array of object
// app.get('/', (req, res) => {
//     const users = [
//     {id: 1, name: 'salman'},
//     {id: 2, name: 'sweata'}
//     ]
//     res.json(users)
// })

// redirect

// app.get('/about', (req, res) => {
//     res.redirect('/user');
// })

// app.get('/about', (req, res) => {
//     res.redirect(301, 'https://www.google.com');
// })

//app.get('/about', (req, res) => {
//    res.redirect('..');   // yaha about se jo, phle google website open hui wo open ho jaegi, mtlb jo back m store tha wahi open ho jata 
//})

// app.get('/user', (req, res) => {
//     res.send("<h1>User Page</h1>")
// })

// 301 se permanently redirect ho jata hain 
