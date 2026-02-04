const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // আপনার MySQL username
  password: "",      // আপনার MySQL password
  database: "product_db"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database!");
});

// ==================== API ====================

// Create Product
app.post("/products", (req, res) => {
  const { name, price, description } = req.body;
  db.query(
    "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
    [name, price, description],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product created!", productId: result.insertId });
    }
  );
});

// Get All Products
app.get("/products", (req, res) => { db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

// Get Single Product
app.get("/products/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM products WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(404).json({ message: "Not found" });
    res.json(result[0]);
  });
});

// Update Product
app.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body;
  db.query(
    "UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?",
    [name, price, description, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Product updated!" });
    }
  );
});

// Delete Product
app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM products WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Product deleted!" });
  });
});

// Server start
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
