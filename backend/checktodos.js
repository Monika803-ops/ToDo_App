require("dotenv").config();
const mongoose = require("mongoose");
const Todo = require("./models/Todo");

async function checkTodos() {
  await mongoose.connect(process.env.MONGO_URI);
  const todos = await Todo.find();
  console.log(todos);
  mongoose.disconnect();
}

checkTodos();
