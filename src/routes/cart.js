const express = require('express');
const axios = require('axios');
const _ = require('lodash');

const router = express.Router();
const carts = {};

router.get('/:id', (req, res) => {
  res.send(`<h1>Cart of ${req.query.name}</h1>` + JSON.stringify(carts[req.params.id]));
});

router.post('/:id', (req, res) => {
  carts[req.params.id] = _.merge({}, carts[req.params.id], req.body);
  res.json(carts[req.params.id]);
});

router.get('/:id/price', async (req, res) => {
  const { data } = await axios.get(req.query.source);
  res.json(data);
});

module.exports = router;
