const express = require('express');
const minimist = require('minimist');
const cart = require('./routes/cart');
const search = require('./routes/search');
const orders = require('./routes/orders');
const users = require('./routes/users');

const args = minimist(process.argv.slice(2));
const app = express();
app.use(express.json());
app.use('/api/cart', cart);
app.use('/api/users', users);
app.use('/api/search', search);
app.use('/api/orders', orders);
app.get('/health', (req, res) => res.send('ok'));
app.listen(args.port || 3000);
