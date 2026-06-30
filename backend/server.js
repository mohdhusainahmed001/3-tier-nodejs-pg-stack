const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = 3000;

const pool = new Pool({
    host: 'db',
    port: 5432,
    user: 'postgres',
    password: 'my_password',
    database: 'postgres'
});

app.get('/', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM onextel'
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
