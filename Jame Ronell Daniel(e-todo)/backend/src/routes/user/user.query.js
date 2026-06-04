const db = require("../../config/db");

exports.createUser = async ({ email, password, name, firstname }) => {
  const sql =
    "INSERT INTO users (email, password, name, firstname) VALUES(?, ?, ?, ?)";
  const [result] = await db.query(sql, [email, password, name, firstname]);
  return result.insertId;
};
exports.readUser = async (id) => {
  const [sql] = await db.query("SELECT * FROM users WHERE id = ? ", [id]);
  return sql[0] || null;
};
exports.readUserbyId = async (id) => {
  const [sql] = await db.query(
    "SELECT id, email, name, firstname, created_at FROM users WHERE id = ? ",
    [id]
  );
  return sql[0] || null;
};
exports.readUserbyEmail = async (email) => {
  const [sql] = await db.query(
    "SELECT id, email, password, name, firstname, created_at FROM users WHERE email = ? ",
    [email]
  );
  return sql[0] || null;
};

exports.updateUser = async (id, { email, password, name, firstname }) => {
  const passwordHashed = await bcrypt.hash(password, 10);
  const sql =
    "UPDATE users SET email = ? , password = ?, name = ?, firstname = ? WHERE id = ? ";
  const [result] = await db.query(sql, [
    email,
    passwordHashed,
    name,
    firstname,
    id,
  ]);
  return result.affectedRows > 0;
};

exports.deleteUser = async (id) => {
  const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
exports.getAllTodosUser = async (user_id) => {
  const [sql] = await db.query("SELECT * FROM todo WHERE user_id = ?", [
    user_id,
  ]);
  return sql;
};
