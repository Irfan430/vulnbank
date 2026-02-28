const express = require("express");
const router = express.Router();
const { flags } = require("../data");

// Vulnerability 5: Hidden pages / Recon
router.get("/", (req, res) => {
  // This route is discoverable via robots.txt
  // Intentionally returns flag when accessed
  res.json({
    success: true,
    message: "লুকানো প্রশাসক প্যানেল অ্যাক্সেস করা হয়েছে",
    flag: flags.hidden,
    warning: "এটি শুধুমাত্র শেখার উদ্দেশ্যে",
  });
});

module.exports = router;
