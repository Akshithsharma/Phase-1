
const express = require("express");
const {
  createTodoController,
  getTodoController,
  deleteTodoController,
  updateTodoController,
} = require("../controllers/todoController");

const router = express.Router();

// POST - Create a new todo
router.post("/create", createTodoController);

// GET - Get all todos for a user by userId
router.get("/getAll/:userId", getTodoController);

// DELETE - Delete a todo by id
router.delete("/delete/:id", deleteTodoController);

// PATCH - Update a todo by id
router.patch("/update/:id", updateTodoController);

module.exports = router;
