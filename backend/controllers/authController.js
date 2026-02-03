const bcrypt = require("bcrypt");
const User = require("../models/userModel");

exports.register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role)
      return res.status(400).json({ message: "All fields required" });

    const hashed = await bcrypt.hash(password, 10);
    await User.createUser(username, email, hashed, role);

    res.json({ message: "User registered successfully" });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error during registration" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & password required" });

    const user = await User.findUserByEmail(email);

    if (user.rows.length === 0)
      return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.rows[0].password);

    if (!match)
      return res.status(400).json({ message: "Wrong password" });

    res.json({
      message: "Login successful",
      role: user.rows[0].role,
      username: user.rows[0].username
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
};
