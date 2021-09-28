const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config()

const app = express();
app.use(express.json());

const port = 3000;
const users = []

app.use(express.static(path.join(__dirname, "../client/build")));

console.log(__dirname);

app.get("/*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/build/index.html"));
});

app.get("/users", authenticateToken, (req, res) => {
    res.json(users.filter(u => u.username == req.user.username));
});


app.post("/user/register", async (req, res) => {
    const { username, password } = req.body;

    if (users.filter(f => username == f.username).length > 0) {
        res.status(409).send();
    } else {
        try {
            const hashedPassword = await bcrypt.hash(password, 10)
            const user = { username: username, password: hashedPassword }
            users.push(user);
            res.status(201).json(users)
        } catch {
            res.status(500).send();
        }
    }
});

app.post("/user/signin", async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username == username);

    if (user == null) {
        return res.status(400).send("cannot find user")
    }

    try {
        if (await bcrypt.compare(password, user.password)) {
            const accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET);
            res.json({ accessToken: accessToken })
        } else {
            res.send("not allowed")
        } 
    } catch {
        res.status(500).send()
    }
});

app.listen(port, () => {
    console.log(`server listening at http://localhost:${port}`)
});

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(" ")[1];
    if (token == null) return res.sendStatus(401);
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    })

}