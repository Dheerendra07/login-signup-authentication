const pool = require("../config/db");

// Create a new user record.
async function createUser({ name, email, password }) {
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password],
  );

  return {
    id: result.insertId,
    name,
    email,
  };
}

// Find one user by email.
async function findUserByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT * FROM users WHERE email = ? LIMIT 1",
    [email],
  );

  return rows[0];
}

// Find one user by id.
async function findUserById(id) {
  const [rows] = await pool.execute(
    "SELECT id, name, email, created_at FROM users WHERE id = ? LIMIT 1",
    [id],
  );

  return rows[0];
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
};
