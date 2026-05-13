// const mongoose = require("mongoose")
import mongoose from "mongoose"
import mongoosePaginate from "mongoose"
const contactSchema = mongoose.Schema({
    first_name:{
        type: String
    },
    last_name:{
        type: String
    },
    email:{
        type: String
    },
    phone:{
        type: String
    },
    address:{
        type: String
    }
})

contactSchema.plugin()

const contact = mongoose.model("Contact", contactSchema)

export default Contact;