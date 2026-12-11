
const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// READ
app.get('/api/books', async (req, res) => {
    const result = await pool.query(
        'SELECT * FROM books ORDER BY id'
    );

    res.json(result.rows);
});

// CREATE
app.post('/api/books', async (req, res) => {
    const { title, author, price } = req.body;

    const result = await pool.query(
        'INSERT INTO books (title, author, price) VALUES ($1, $2, $3) RETURNING *',
        [title, author, price]
    );

    res.status(201).json(result.rows[0]);
});

// UPDATE
app.put('/api/books/:id', async (req, res) => {
    const { title, author, price } = req.body;

    const result = await pool.query(
        'UPDATE books SET title=$1, author=$2, price=$3 WHERE id=$4 RETURNING *',
        [title, author, price, req.params.id]
    );

    res.json(result.rows[0]);
});

// DELETE
app.delete('/api/books/:id', async (req, res) => {
    await pool.query(
        'DELETE FROM books WHERE id=$1',
        [req.params.id]
    );

    res.json({
        message: 'Deleted'
    });
});

// Error handling
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        message: 'Server error'
    });
});

// Start server
async function start() {
    await pool.query('SELECT 1');

    console.log('Database connected');

    app.listen(process.env.PORT || 3000, () => {
        console.log('Server started');
    });
}

start().catch(console.error);
