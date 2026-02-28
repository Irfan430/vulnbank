const express = require("express");
const router = express.Router();
const { users, flags } = require("../data");

// Vulnerability 1: SQL Injection (simulated)
router.get("/search", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.json({
      success: false,
      message: "অনুসন্ধান প্যারামিটার প্রয়োজন",
    });
  }

  // Vulnerable: Simulating SQL injection
  // In real scenario, this would be actual SQL query
  const query = `SELECT * FROM users WHERE username LIKE '%${name}%'`;

  // Check if injection payload is used
  if (name.includes("' OR '1'='1")) {
    return res.json({
      success: true,
      message: "SQL ইনজেকশন সফল!",
      query: query,
      results: users,
      flag: flags.sqli,
    });
  }

  // Normal search
  const results = users.filter((u) => u.username.includes(name));
  res.json({
    success: true,
    query: query,
    results: results,
  });
});

// Vulnerability 2: IDOR (Insecure Direct Object Reference)
router.get("/balance", (req, res) => {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({
      success: false,
      message: "ID প্যারামিটার প্রয়োজন",
    });
  }

  const userId = parseInt(id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "ব্যবহারকারী পাওয়া যায়নি",
    });
  }

  // Vulnerable: No authentication check, direct access to any user's balance
  res.json({
    success: true,
    message: `${user.username} এর অ্যাকাউন্ট ব্যালেন্স`,
    user: {
      id: user.id,
      username: user.username,
      balance: user.balance,
    },
    flag: userId !== 1 ? flags.idor : null, // Flag when accessing other user's account
  });
});

// Vulnerability 3: Sensitive Data Exposure
router.get("/users", (req, res) => {
  // Vulnerable: No authentication required, returns all users with passwords
  res.json({
    success: true,
    message: "সমস্ত ব্যবহারকারীর তথ্য",
    users: users,
    flag: flags.exposure,
  });
});

module.exports = router;
