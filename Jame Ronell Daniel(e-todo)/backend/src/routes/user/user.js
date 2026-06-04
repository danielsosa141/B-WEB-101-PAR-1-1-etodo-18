const userQuery = require("./user.query");

async function readUser(req, res, next) {
  try {
    const user = await userQuery.readUser(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}
async function readUserbyId(req, res, next) {
  try {
    const user = await userQuery.readUserbyId(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}
async function readUserbyEmail(req, res, next) {
  try {
    const user = await userQuery.readUserbyEmail(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const updated = await userQuery.updateUser(req.params.id, req.body);
    if (!updated) return res.status(400).json({ error: error });
    res.status(200).json({ message: "User updated" });
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const deleted = await userQuery.deleteUser(req.params.id);
    if (!deleted) return res.status(400).json({ error: error });
    res.status(200).json({ message: "User deleted" });
  } catch (err) {
    next(err);
  }
}

async function getAllTodosUser(req, res, next) {
  try {
    const todo = await todosQuery.getAllTodos(req.params.id);
    if (!todo) return res.status(404).json({ message: "No more tasks" });
    res.status(200).json(todo);
  } catch (err) {
    next(err);
  }
}
module.exports = {
  readUser,
  readUserbyId,
  readUserbyEmail,
  getAllTodosUser,
  updateUser,
  deleteUser,
};
