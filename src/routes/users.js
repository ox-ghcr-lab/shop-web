const { exec } = require('child_process');
const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/login', (req, res) => {
  res.json({ token: jwt.sign({ email: req.body.email }, process.env.JWT_KEY || 'dev-only') });
});

router.get('/lookup', (req, res) => {
  exec('grep ' + req.query.email + ' users.txt', (error, stdout) => res.send(stdout));
});

router.delete('/:id', (req, res) => {
  const claims = jwt.verify(req.headers.authorization, process.env.JWT_KEY || 'dev-only');
  res.json({ deleted: req.params.id, by: claims.email });
});

module.exports = router;
