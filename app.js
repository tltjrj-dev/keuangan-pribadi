// app.js
require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');


const app = express();
app.use(cors());
app.use(express.json());


// koneksi pool
const pool = mysql.createPool({
host: process.env.DB_HOST || 'localhost',
user: process.env.DB_USER || 'root',
password: process.env.DB_PASSWORD || '',
database: process.env.DB_NAME || 'personal_finance',
waitForConnections: true,
connectionLimit: 10,
queueLimit: 0
});


// helper run query
async function query(sql, params) {
const [rows] = await pool.execute(sql, params);
return rows;
}


// Routes
// 1. dapatkan categories
app.get('/api/categories', async (req, res) => {
try {
const rows = await query('SELECT * FROM categories ORDER BY name');
res.json(rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


// 2. buat category
app.post('/api/categories', async (req, res) => {
const { name, type } = req.body;
try {
const result = await query('INSERT INTO categories (name, type) VALUES (?, ?)', [name, type]);
res.json({ id: result.insertId, name, type });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


// 3. list transactions (dengan filter opsional)
app.get('/api/transactions', async (req, res) => {
// optional query: from, to, type
const { from, to, type } = req.query;
try {
let sql = `SELECT t.id, t.date, t.amount, t.note, c.id as category_id, c.name as category_name, c.type as category_type
FROM transactions t
LEFT JOIN categories c ON t.category_id = c.id`;
app.listen(PORT, () => console.log(`API berjalan di http://localhost:${PORT}`));
