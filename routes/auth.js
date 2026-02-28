const express = require("express");
const router = express.Router();
const { users, flags } = require("../data");

// Intentionally vulnerable login with no rate limiting
let loginAttempts = {};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Track login attempts (for UI display, but no actual rate limiting)
  if (!loginAttempts[username]) {
    loginAttempts[username] = 0;
  }
  loginAttempts[username]++;

  // Vulnerable: No rate limiting, simple string comparison
  const user = users.find((u) => u.username === username && u.password === password);

  if (user) {
    // Successful login
    return res.json({
      success: true,
      message: `স্বাগতম ${user.username}!`,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      flag: user.role === "admin" ? flags.brute : null,
      attempts: loginAttempts[username],
    });
  }

  // Failed login
  res.status(401).json({
    success: false,
    message: "ভুল ব্যবহারকারীনাম বা পাসওয়ার্ড",
    attempts: loginAttempts[username],
  });
});

router.post("/logout", (req, res) => {
  res.json({ success: true, message: "লগআউট সফল" });
});

module.exports = router;
