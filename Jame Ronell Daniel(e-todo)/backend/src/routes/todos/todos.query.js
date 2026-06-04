const db = require("../../config/db");

exports.createTodo = async (
  user_id,
  { title, description, status, due_time, priority }
) => {
  const sql =
    "INSERT INTO todo (user_id, title, description, status, due_time, priority) VALUES(?, ?, ?, ?, ?, ?) ";
  const [result] = await db.query(sql, [
    user_id,
    title,
    description || "",
    status || "not started",
    due_time,
    priority || "medium",
  ]);
  return {
    id: result.insertId,
    user_id,
    title,
    description: description || "",
    status: status || "in progress",
    due_time,
    priority: priority || "medium",
  };
};
exports.getAllTodos = async (user_id) => {
  const [rows] = await db.query("SELECT * FROM todo WHERE user_id = ?", [
    user_id,
  ]);
  return rows;
};
exports.getOneTodo = async (user_id, id) => {
  const [rows] = await db.query(
    "SELECT title, description, status FROM todo WHERE id= ? AND user_id= ? ",
    [id, user_id]
  );
  return rows[0] || null;
};
exports.updateTodo = async (
  id,
  user_id,
  { title, description, status, due_time, priority }
) => {
  const sql =
    "UPDATE todo SET title= ?, description= ?, status= ?, due_time= ?, priority=? WHERE id = ? AND user_id= ?";
  const [result] = await db.query(sql, [
    title,
    description,
    status,
    due_time,
    priority,
    id,
    user_id,
  ]);
  if (result.affectedRows > 0) {
    const [rows] = await db.query(
      "SELECT * FROM todo WHERE id = ? AND user_id = ?",
      [id, user_id]
    );
    return rows[0];
  }
  return null;
};

exports.deleteTodo = async (user_id, id) => {
  const [sql] = await db.query("DELETE FROM todo WHERE id = ? AND user_id= ?", [
    id,
    user_id,
  ]);
  return sql.affectedRows > 0;
};
