const express = require("express");
const Todo = require("../models/Todo");
const auth = require("../middleware/auth");

const router = express.Router();


router.get("/", auth, async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.id });
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error fetching todos" });
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const todo = new Todo({
      text: req.body.text,
      completed: false,
      userId: req.user.id,
    });

    await todo.save();
    res.json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error saving todo" });
  }
});


router.put("/:id", auth, async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { completed: req.body.completed },
      { new: true }
    );

    if (!todo) return res.status(404).json({ msg: "Todo not found" });

    res.json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error updating todo" });
  }
});


router.delete("/:id", auth, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!todo) return res.status(404).json({ msg: "Todo not found" });

    res.json({ msg: "Todo deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error deleting todo" });
  }
});

module.exports = router;
