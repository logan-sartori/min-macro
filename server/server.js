const express = require('express');
const path = require('path');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const connectToDatabase = require('./db.js');
const User = require('./models/user.js');
require('dotenv').config()

connectToDatabase();

const app = express();
app.use(express.json());

const port = 3000;

app.use(express.static(path.join(__dirname, "../client/build")));

console.log(__dirname);

app.get("/users", authenticateToken, async (req, res) => {
    const data = await User.find();
    res.json(data);
});

app.post("/api/register", async (req, res) => {
    const { username, password } = req.body;
    const existingUser = await User.findOne({username});

    if (existingUser) {
        res.status(409).send();
    } else {
        try {
            const hashedPassword = await bcrypt.hash(password, 10)
            const user = new User({
                username: username,
                password: hashedPassword,
            });
            const savedUser = await user.save();
            res.status(201).send({username: savedUser.username, password: savedUser.password})
        } catch(e) {
            console.log(e);
            res.status(500).send();
        }
    }
});

app.post("/api/signin", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({username});

    if (!user) {
        return res.status(400).send("cannot find user")
    }

    try {
        if (await bcrypt.compare(password, user.password)) {
            const accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET);
            res.json({ accessToken: accessToken });
        } else {
            res.send("not allowed")
        } 
    } catch {
        res.status(500).send()
    }
});

app.get("/*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/build/index.html"));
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