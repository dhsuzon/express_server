const express = require("express");
const CORS = require('cors');



const app = express();
const port = process.env.PORT || 4000;

app.use(CORS());
app.use(express.json());

const users = [
    { id: 1, name: "suzon", email: "anwar@gmail.com" },
    { id: 2, name: "delwar", email: "delwar@gmail.com" },
    { id: 3, name: "forhad", email: "forhad@gmail.com" }
]

app.get("/", (req, res) => {
    res.send("this home page")
})

app.get("/users", (req, res) => {
    res.send(users)
})

app.post("/users", (req, res) => {
    console.log("data in the request", req.body);
    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);
    res.send({ status: 201, data: newUser, message: "user created succesfully" });
})

app.get("/product", (req, res) => {
    res.send("thid product route")
})

app.listen(port, () => {
    console.log(`server is running http://localhost:${port}`)
})