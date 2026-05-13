// old way to import express
// const express = require("express")
        //or
// new tarike se ayse likhte 
import express from "express"
const app = express()

//old way to import model
// const Contact = require("./models/contacts.models")
        //or
// new way to import model
import Contact from "./models/contacts.models.js"
import ContactRoutes from "./routes/contacts.routes.js"
import { connectDB } from "./config/database.js"

const PORT = process.env.PORT

//Database Connection
connectDB();

//Middleware
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))

//Routes
app.use("/", ContactRoutes)

app.listen(PORT, () => {
    console.log(`Server started Successfully on port ${PORT}`);
})