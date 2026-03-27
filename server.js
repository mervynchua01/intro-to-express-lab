const express = require("express");
const app = express();

app.get("/greetings/:username", (req, res) => {
  const name = req.params.username;
  res.send(`Hello there, ${name}!`);
});

app.get("/roll/:number", (req, res) => {
  const num = req.params.number;

  if (isNaN(num)) {
    return res.send("You must specify a number.");
  }

  const roll = Math.floor(Math.random() * (Number(num) + 1));
  res.send(`You rolled a ${roll}.`);
});

const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

app.get("/collectibles/:index", (req, res) => {
  const idx = Number(req.params.index);
  const item = collectibles[idx];

  if (!item) {
    return res.send("This item is not yet in stock. Check back soon!");
  }

  res.send(
    `So, you want the ${item.name}? For ${item.price}, it can be yours!`,
  );
});

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

app.get("/shoes", (req, res) => {
  let results = shoes;

  if (req.query["min-price"]) {
    results = results.filter((s) => s.price >= Number(req.query["min-price"]));
  }
  if (req.query["max-price"]) {
    results = results.filter((s) => s.price <= Number(req.query["max-price"]));
  }
  if (req.query.type) {
    results = results.filter((s) => s.type === req.query.type);
  }

  res.send(results);
});

app.listen(3000, () => console.log("Server running on port 3000"));
