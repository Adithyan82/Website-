const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",            // 👈 put your MySQL username here
  password: "M4$Mukund", // 👈 put your MySQL password here
  database: "portfolio_db"  // 👈 make sure this database exists
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
    process.exit(1);
  }
  console.log("✅ Connected to MySQL database");
});

// Contact form route (no user_id)
app.post("/api/contact", (req, res) => {
  const { sender_name, sender_email, message } = req.body;

  if (!sender_name || !sender_email || !message) {
    return res.status(400).json({ message: "All fields are required" });
  }

  db.query(
    "INSERT INTO messages (sender_name, sender_email, message) VALUES (?, ?, ?)",
    [sender_name, sender_email, message],
    (err) => {
      if (err) {
        console.error("❌ DB error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ message: "Message sent successfully!" });
    }
  );
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});