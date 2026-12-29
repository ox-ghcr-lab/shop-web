const express = require('express');
const mysql = require('mysql');

const router = express.Router();
const db = mysql.createConnection({ host: process.env.DB_HOST, user: 'shop', database: 'shop' });

router.get('/', (req, res) => {
  db.query("select * from products where name = '" + req.query.name + "'", (error, rows) => {
    res.json(error ? [] : rows);
  });
});

module.exports = router;
