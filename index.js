// const express = require('express');
// const fs = require('fs');
// const app = express();

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// app.use((req, res, next) => {
//   const log = `${req.method} ${req.url} at ${new Date().toISOString()}\n`;


//   fs.appendFile('test.txt', log, (err) => {
//     if (err) {
//       console.error('Error writing log:', err);
//     }
//   });

//   console.log(log); // console par bhi show karega
//   next(); // route handler ko control dega
// });

// // Routes
// app.get('/home', (req, res) => {
//   res.send("this is home page");
// });

// app.get('/products', (req, res) => {
//   res.send("all product list");
// });

// app.post('/post', (req, res) => {
//   console.log(req.body);
//   res.send("A new product has been added");
// });

// app.get('/categories', (req, res) => {
//   res.send("Here is the list of all categories.");
// });

// // POST /categories
// app.post('/categories', (req, res) => {
//   res.send("A new category has been created.");
// });

// // Server start
// app.listen(4000, () => {
//   console.log('server run on http://localhost:4000');
// });
