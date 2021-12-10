const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const connectToDatabase = require("./db.js");
const User = require("./models/user.js");
const cors = require("cors");
const apiSearch = require("./apiService");
const user = require("./models/user.js");
const { isError } = require("util");
const { O_RDONLY } = require("constants");
const { use } = require("bcrypt/promises");

require("dotenv").config();

connectToDatabase();

const app = express();
app.use(express.json());
app.use(cors());

const port = 3000;

app.use(express.static(path.join(__dirname, "../client/build")));

console.log(__dirname);

app.get("/users", authenticateToken, async (req, res) => {
  const data = await User.find();
  res.json(data);
});

app.post("/api/register", async (req, res) => {
  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });

  if (existingUser) {
    res.status(409).send({ error: "username already exists" });
  } else {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({
        username: username,
        password: hashedPassword,
      });
      const savedUser = await user.save();
      res.status(201).send({ username: savedUser.username, password: savedUser.password });
    } catch (e) {
      console.log(e);
      res.status(500).send();
    }
  }
});
app.post("/api/settings", authenticateToken, async (req, res) => {
  const { username, settings } = req.body;
  const user = await User.findOne({username});
  user.settings = { ...user.settings, goalCalories: settings.goalCalories}
  await user.save();
})

app.get("/api/settings", authenticateToken, async (req, res) => {
  const username = req.query.user;
  const user = await User.findOne({username})
  res.json(user.settings)
})
app.post("/api/signin", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.status(400).json({ error: "invalid log in" });
  }

  try {
    if (await bcrypt.compare(password, user.password)) {
      const tok = jwt.sign(user.toJSON(), process.env.ACCESS_TOKEN_SECRET);
      const u = {
        token: tok,
        username: user.username,
        foods: user.foods,
      };
      res.json(u);
    } else {
      res.status(400).json({ error: "invalid log in" });
    }
  } catch (e) {
    console.log(e);
    res.status(500).send();
  }
});

app.post("/api/save", authenticateToken, async (req, res) => {
  const { username, food, date } = req.body;
  const user = await User.findOne({ username });
  let currentLog = user.log.find((l) => l.date == date);
  const foodToAdd = {
    name: food.name,
    calories: food.calories == undefined ? 0 : food.calories,
    carbs: food.carbs == undefined ? 0 : food.carbs,
    fat: food.fat == undefined ? 0 : food.fat,
    protein: food.protein == undefined ? 0 : food.protein,
    serving_qty: food.serving_qty,
    serving_unit: food.serving_unit,
    amount: food.amount,
  };

  if (currentLog == undefined) {
    user.log.push({ date: date, foods: [foodToAdd] });
  } else {
    currentLog.foods.push(foodToAdd);
  }
  await user.save();
  res.json({ result: "success" });
});

app.get("/api/track", authenticateToken, async (req, res) => {
  const username = req.query.username;
  const user = await User.findOne({ username });
  const result = user.log.map((log) => {
    return {
      date: log.date,
      totalCals: log.foods.reduce((a, v) => (a = a + v.calories * v.amount), 0),
    };
  });

  res.json(result.sort((a, b) => new Date(a.date) - new Date(b.date)));
});

app.post("/api/delete-food", authenticateToken, async (req, res) => {
  const { username, food, date } = req.body;
  const user = await User.findOne({ username });
  let log = user.log.filter((l) => l.date == date)[0];
  if (food == "$$$CLEAR$$$") {
    log.foods = [];
  } else {
    let editedFoods = log.foods.filter((f) => f._id != food._id);
    log.foods = editedFoods;
  }
  user.log = user.log.filter(i => i._id != log._id);
  user.log.push(log);
  await user.save();
  res.json({ result: "success" });
});

app.post("/api/edit-food", authenticateToken, async (req, res) => {
  const { username, food, date } = req.body;
  const user = await User.findOne({ username });
  let log = user.log.filter((l) => l.date == date)[0];
  let editedFoods = log.foods.filter((f) => f._id != food._id);
  editedFoods.push(food);
  log.foods = editedFoods;
  user.log = user.log.filter(i => i._id != log._id); 
  user.log.push(log);
  await user.save();
});

app.get("/api/search", authenticateToken, async (req, res) => {
  let result = await apiSearch.search(req.query.query);
  res.json(result);
});

app.get("/api/foods", authenticateToken, async (req, res) => {
  const username = req.query.user;
  const date = req.query.date;
  const user = await User.findOne({ username });
  const log = user.log.find((l) => l.date == date);
  if (log != undefined) {
    res.json(user.log.find((l) => l.date == date).foods);
  } else {
    res.json([]);
  }
});

app.get("/api/search/branded", authenticateToken, async (req, res) => {
  const result = await apiSearch.getBrandedNutrients(req.query.query);
  res.json(result);
});

app.get("/api/search/common", authenticateToken, async (req, res) => {
  const result = await apiSearch.getCommonNutrients(req.query.query);
  res.json(result);
});

app.get("/*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});

app.listen(port, () => {
  console.log(`server listening at http://localhost:${port}`);
});

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (token == null) return res.sendStatus(401);
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}
