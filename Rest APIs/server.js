const express = require("express");
const app = express();

// Middleware to read JSON body
app.use(express.json());

// Fake database
let users = [
  { id: 1, name: "Parth", email: "parth@gmail.com" }
];

// GET
app.get("/users", (req, res) => {
  res.json(users);
});

// POST
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT
app.put("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const index = users.findIndex(user => user.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  // Replace entire object
  users[index] = {
    id: userId,
    name: req.body.name,
    email: req.body.email
  };

  res.json(users[index]);
});


// PATCH
app.patch("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Update only provided fields
  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;

  res.json(user);
});


// DELETE
app.delete("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const initialLength = users.length;

  users = users.filter(user => user.id !== userId);

  if (users.length === initialLength) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
});


// Server start
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
