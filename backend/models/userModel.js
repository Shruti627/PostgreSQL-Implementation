const db = require("../config/db");

exports.createUser = async (username, email, password, role) => {
  return db.query(
    "INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4)",
    [username, email, password, role]
  );
};

exports.findUserByEmail = async (email) => {
  return db.query("SELECT * FROM users WHERE email = $1", [email]);
};
