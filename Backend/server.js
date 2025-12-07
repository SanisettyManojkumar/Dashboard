const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const EmployeesModel = require("./Model/details");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/users")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// CREATE user
app.post('/users', (req, res) => {
  EmployeesModel.create(req.body)
    .then(user => res.json(user))
    .catch(err => res.status(400).json(err));
});

// READ all users
app.get('/users', (req, res) => {
  EmployeesModel.find()
    .then(users => res.json(users))
    .catch(err => res.status(400).json(err));
});

app.listen(3002, () => {
  console.log("✅ Server running on port 3002");
});
