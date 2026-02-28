const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Routes
const authRoutes = require("./routes/auth");
const apiRoutes = require("./routes/api");
const homeRoutes = require("./routes/home");
const adminRoutes = require("./routes/admin");

app.use("/auth", authRoutes);
app.use("/api", apiRoutes);
app.use("/comment", homeRoutes);
app.use("/admin", adminRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "VulnBank is running" });
});

// Serve index.html for root path
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`VulnBank is running on http://localhost:${PORT}`);
  console.log(`⚠️  শুধু শেখার জন্য — কখনো অন্যের সিস্টেমে ব্যবহার করবেন না`);
});
