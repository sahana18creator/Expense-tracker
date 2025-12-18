const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Bmsce@31052006",   // 🔴 change this
  database: "expense_tracker"
});

db.connect(err => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL Connected");
  }
});

// 🔹 REGISTER
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, password],
    err => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

// 🔹 LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (result.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    }
  );
});

// 🔹 ADD EXPENSE
app.post("/add-expense", (req, res) => {
  const { username, amount, category, note, date } = req.body;

  db.query(
    "INSERT INTO expenses (username, amount, category, note, exp_date) VALUES (?, ?, ?, ?, ?)",
    [username, amount, category, note, date],
    err => {
      if (err) {
        console.log(err);
        return res.json({ success: false });
      }
      res.json({ success: true });
    }
  );
});

// 🔹 GET EXPENSES
app.post("/get-expenses", (req, res) => {
  const { username } = req.body;

  db.query(
    "SELECT * FROM expenses WHERE username=? ORDER BY exp_date DESC",
    [username],
    (err, result) => {
      if (err) return res.json([]);
      res.json(result);
    }
  );
});

// 🔹 DELETE EXPENSE
app.post("/delete-expense", (req, res) => {
  const { id } = req.body;

  db.query(
    "DELETE FROM expenses WHERE id=?",
    [id],
    err => {
      if (err) return res.json({ success: false });
      res.json({ success: true });
    }
  );
});

// 🔹 EDIT EXPENSE  ✅ ADD HERE
app.post("/edit-expense", (req, res) => {
  const { id, amount, note } = req.body;

  db.query(
    "UPDATE expenses SET amount=?, note=? WHERE id=?",
    [amount, note, id],
    err => {
      if (err) {
        console.log(err);
        return res.json({ success: false });
      }
      res.json({ success: true });
    }
  );
});


// 🔹 SERVER START
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

