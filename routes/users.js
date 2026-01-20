const express = require("express");
const router = express.Router();

let users = [
  { id: 1, name: "Ali", age: 12 },
  { id: 2, name: "Vali", age: 15 },
];

router.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send("User topilmadi");
  res.json(user);
});

router.post("/", (req, res) => {
  const { name, age } = req.body;
  if (!name || !age)
    return res.status(400).send("Xato: name va age kiritilmadi");

  const newUser = { id: users.length + 1, name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

router.put("/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).send("User topilmadi");

  const { name, age } = req.body;
  if (!name || !age)
    return res.status(400).send("Xato: maʼlumotlar toʻliq emas");

  user.name = name;
  user.age = age;
  res.json(user);
});

router.delete("/:id", (req, res) => {
  users = users.filter((u) => u.id !== parseInt(req.params.id));
  res.send("User o'chirilgan");
});

router.get("/error", (req, res, next) => {
  next(new Error("Ataylab chiqarilgan xato"));
});

module.exports = router;
