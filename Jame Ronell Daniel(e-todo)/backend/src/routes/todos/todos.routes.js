const express = require("express");
const todos = require("./todos");
const router = express.Router();
const authMiddleware = require("../../middleware/auth");

router.use(authMiddleware);

router.get("/", todos.getAllTodos);
router.get("/:id", todos.getOneTodo);
router.post("/", todos.createTodo);
router.put("/:id", todos.updateTodo);
router.patch("/:id", todos.updateTodo);
router.delete("/:id", todos.deleteTodo);

module.exports = router;
