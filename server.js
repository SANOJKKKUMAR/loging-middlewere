const express = require('express');
const fs = require('fs');
const app = express();

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Logging Middleware
app.use((req, res, next) => {
  const log = `${req.method} ${req.url} at ${new Date().toISOString()}\n`;

  fs.appendFile('test.txt', log, (err) => {
    if (err) {
      console.error('Error writing log:', err);
    }
  });

  console.log(log);
  next();
});

// Import Routes
const productRoutes = require('./productRoutes');
const categoryRoutes = require('./categoryRoutes');

// Use Routes
app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);

// Home Route
app.get('/home', (req, res) => {
  res.send("this is home page");
});

// Server start
app.listen(4000, () => {
  console.log('server run on http://localhost:4000');``
});
