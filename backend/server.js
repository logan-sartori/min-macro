const express = require("express");
const path = require('path');

const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, "../frontend/static")));

app.get("/*", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});
app.listen(port, () => {
    console.log(`server listening at http://localhost:${port}`)
});  