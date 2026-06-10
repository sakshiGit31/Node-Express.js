import express from "express"
const router = express.Router()

import {
    getContacts,
    getContact,
    addContactPage,
    addContact,
    updateContactPage,
    updateContact,
    deleteContact
} from "../controller/contact.controller.js"


//Routes
router.get('/', getContacts) // ye wala route home page ko open karega jisme sare contacts show honge
router.get('/show-contact/:id', getContact) // ye wala route show-contact page ko open karega jisme contact ka details show hoga
router.get('/add-contact', addContactPage)  // ye wala route add-contact page ko open karega 
router.post('/add-contact', addContact) //ye wala route add-contact page se data leke database me store karega
router.get('/update-contact/:id', updateContactPage) 
router.post('/update-contact/:id', updateContact) // ye wala route update-contact page se data leke database me update karega
router.get('/delete-contact/:id', deleteContact) 

export default router
// module.exports = router ;