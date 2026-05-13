// const express = require('express') // old command
import express, { urlencoded } from 'express' //ES6 version of js (new command)
const app = express()

// middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended : false}))

app.use(express.static('public'))


app.get('/', (req, res) => {
    res.send("Home Page")
})

// app.get('/about', (req, res) => {
//     res.send("<h1>About Page</h1>")
// })

// ab m chahti hu ki jaise hi main "about" route open karu  toh hamare paas ek html ki file open ho jaye => uske liye ek method aata hain jisko kehte hain "render", jo response ka hi method hain.

// app.get('/about', (req, res) => {
//     res.render("about")
// })

// app.get('/about', (req, res) => {
//     res.render("profile")
// })

// app.get('/about', (req, res) => {
//     let items = ['Apple', 'Banana', 'Cherry', 'Orange']
//      res.render("about", {
//         title: 'Home page', 
//         message: "Welcome",
//         items
//     })
//  })

app.get('/about', (req, res) => {
    var users =[
        {name: 'Akshay Kumar',age: 25,city:'Delhi'},
        {name: 'Salman Khan', age: 24,city:'Mumbai'},
        {name: 'Shahid Kapoor', age:23,city:'Goa'},
        {name: 'John Abraham', age:22, city: 'Delhi'},
        {name: 'Kartrina kaif', age: 23, city: 'Agra'}
    ];

    res.render("about", {
        title: 'Home Page',
        message: "Welcome",
        items: users
    })
})

app.get('/form', (req, res) => {
    res.render('form', {message: null})
})

// app.post('/submit', (req, res) => {
//     const name = req.body
//     res.send(name)  
// })

// app.post('/submit', (req, res) => {
//     const name = req.body.myname
//     const message = `Hello, ${name} You Submitted the form. `
//     res.send(message)  send krne se jo bhi message hain wo alag page pr show hoga .
// })

app.post('/submit', (req, res) => {
    const name = req.body.myname
    
    const message = `Hello, ${name} You Submitted the form. `
    res.render('form', {message: message}) // render krne se wo message same page pr hi show hoga .
})


app.listen(3000, () => {
    console.log("Server started successfully on port : 3000");
})

// jb form ko submit kr rahe ho toh uske liye hm post use krte hain , jb bhi data add krna hain ya update krna hain toh post hi use hota hain. aur hmare route ka name rhega submit.