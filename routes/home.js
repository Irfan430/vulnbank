const express = require("express");
const router = express.Router();
const { comments, flags } = require("../data");

// Vulnerability 6: Stored XSS
router.get("/comments", (req, res) => {
  res.json({
    success: true,
    comments: comments,
  });
});

router.post("/comment", (req, res) => {
  const { author, text } = req.body;

  if (!author || !text) {
    return res.status(400).json({
      success: false,
      message: "লেখক এবং মন্তব্য প্রয়োজন",
    });
  }

  // Vulnerable: No input sanitization, stored XSS
  const newComment = {
    id: comments.length + 1,
    author: author,
    text: text, // Directly stored without sanitization
  };

  comments.push(newComment);

  // Check if XSS payload is detected
  const xssFlag = text.includes("<script>") || text.includes("alert(");

  res.json({
    success: true,
    message: "মন্তব্য যোগ করা হয়েছে",
    comment: newComment,
    flag: xssFlag ? flags.xss : null,
  });
});

module.exports = router;
