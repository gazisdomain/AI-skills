// demo/auth.js
// User authentication module
// NOTE: This file contains intentional flaws for skill demonstration purposes.

const db = require('./db');
const jwt = require('jsonwebtoken');

// FLAW 1: Hardcoded secret
const JWT_SECRET = 'supersecret123';

async function loginUser(username, password) {
  // FLAW 2: SQL injection — user input concatenated directly into query
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  const result = await db.query(query);

  // FLAW 3: Missing null check — result.rows could be empty
  const user = result.rows[0];

  // FLAW 4: No error handling on token signing
  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET);

  return token;
}

async function getUserProfile(userId) {
  // FLAW 5: No authorization check — any authenticated user can fetch any profile
  const result = await db.query('SELECT * FROM users WHERE id = $1', [userId]);
  return result.rows[0];
}

module.exports = { loginUser, getUserProfile };
