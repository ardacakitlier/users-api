const express = require("express");

const app = express();
app.use(express.json());
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Hello from my first API");
});

const users = [
    { id: 1, name: "Arda", age: 20 },
    { id: 2, name: "Ali", age: 17 },
    { id: 3, name: "Hasan", age: 25 }
];

let nextID = 4;

app.get("/users", (req, res) => {
    res.json(users);
});


app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    for (const user of users) {
        if (user.id === id) {
            return res.json(user);
        }
    }
    res.status(404).json({ message: "User not found" });
});


app.post("/users", (req, res) => {
    const newUser = {

        id: nextID,
        name: req.body.name,
        age: req.body.age

    };

    nextID = nextID + 1;
    users.push(newUser);
    res.status(201).json(newUser);
});


app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    for (let i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            users.splice(i, 1);
            return res.json({ message: "User deleted" });
        }
    }

    res.status(404).json({ message: "User not found" });
});


app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);
    for (const user of users) {
        if (user.id === id) {
            user.name = req.body.name;
            user.age = req.body.age;
            return res.json(user);

        }
    }

    res.status(404).json({ message: "User not found" });

});



app.listen(PORT, () => {
    console.log("Server is running on http://localhost:" + PORT);
});

