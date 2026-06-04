const todosQuery = require("./todos.query");

async function getAllTodos(req, res, next) {
  try {
    const userId = req.user.user_id;
    const todos = await todosQuery.getAllTodos(userId);
    if (!todos || todos.length === 0) {
      return res.status(200).json({ todos: [] });
    }

    res.status(200).json({ todos: todos });
  } catch (err) {
    next(err);
  }
}

async function getOneTodo(req, res, next) {
  try {
    const userId = req.user.user_id;
    const todo = await todosQuery.getOneTodo(userId, req.params.id);
    if (!todo) return res.status(404).json({ message: "No more tasks" });
    res.status(200).json(todo);
  } catch (err) {
    next(err);
  }
}

async function createTodo(req, res, next) {
  try {
    const userId = req.user.user_id;
    const newTodo = await todosQuery.createTodo(userId, req.body);
    if (!newTodo) {
      return res.status(400).json({ error: "Todo create failed" });
    }
    res.status(201).json({ todo: newTodo });
  } catch (err) {
    next(err);
  }
}
async function updateTodo(req, res, next) {
  try {
    const userId = req.user.user_id;
    const updatedTodo = await todosQuery.updateTodo(
      req.params.id,
      userId,
      req.body
    );
    if (!updatedTodo) res.status(400).json({ error: "Todo update faild" });
    res.status(200).json({ message: "Todo updated" });
  } catch (err) {
    next(err);
  }
}
async function deleteTodo(req, res, next) {
  try {
    const userId = req.user.user_id;
    const deletedTodo = await todosQuery.deleteTodo(userId, req.params.id);
    if (!deletedTodo) res.status(400).json({ error: "Todo delete failed" });
    res.status(200).json({ message: "Todo deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllTodos,
  getOneTodo,
  createTodo,
  updateTodo,
  deleteTodo,
};
