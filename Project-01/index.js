import express from 'express';
import fs from 'fs';
const users = JSON.parse(fs.readFileSync('./MOCK_DATA.json', 'utf-8'));

const app = express();


const PORT = 8000;

//Middleware => hr req pr middleware chalta hain, middleware ne postman ke jo data hain jo hmne apna data bnaya usko uthaya aur uska ek javascript object bnaya aur usko req.body me store kr diya, taki hm usko use kr sake

app.use(express.urlencoded({extended: false})); // for parsing application/x-www-form-urlencoded

// ROUTES

        
// app.get("/users", (req, res) => {
//     return res.json(users);
// })

              // (Good Practice to use /api (/api/users))  for API routes and / for frontend routes
              
app.get("/api/users", (req, res) => {
   return res.json(users);
})


// app.get("/users", (req, res) => {
//     const html =`
//     <ul>
//     ${users.map((user) => `<li>${user.first_name}</li>`).join('')}
//     </ul>
//     `;
//     return res.send(html);
// })

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id); // yaha pr hm id ko get kr rahe hain
    const user = users.find((user) => user.id === id); // yaha pr hm users array me se user ko find kr rahe hain jiska id match krta hai
    return res.json(user); // yaha pr hm user ko json format me return kr rahe hain
})

app.post("/api/users", (req, res) => {
    // TODO: Create a new user
 const body = req.body
 users.push({...body, id: users.length + 1}); // yaha pr hm users array me body ko push kr rahe hain, body me wo data hoga jo hmne postman me send kiya hai
 fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err, data) => {
    return res.json({status: 'Success', id: users.length + 1});
 });
 console.log("Body:", body);
});

// app.patch("/api/users/:id", (req, res) => {
//     // TODO: Update a user (Edit the user with id)
//     return res.json({status: 'Pending'});
// });
// app.delete("/api/users/:id", (req, res) => {
//     // TODO: Delete a user with id
//     return res.json({status: 'Pending'});
// });



// Merge all the above routes with same path and different methods

// app
// .route("/api/users/:id")
// .get((req, res) => {
//     const id = Number(req.params.id);
//     const user = users.find((user) => user.id === id);
//     return res.json(user);
// })
// .patch((req, res) => {
//     // TODO: Update a user (Edit the user with id)
//     return res.json({status: 'Pending'});
// })
// .delete((req, res) => {
//     // TODO: Delete a user with id
//     return res.json({status: 'Pending'});
// });

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

