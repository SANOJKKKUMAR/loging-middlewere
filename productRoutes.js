const express = require('express');
const router = express.Router();

// GET /products
router.get('/', (req, res) => {
  res.send("all product list");
});

// POST /products
router.post('/', (req, res) => {
  console.log(req.body);
  res.send("A new product has been added");
});

module.exports = router;
