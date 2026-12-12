const express = require('express');
const {
  recordSale,
  getAllSales,
  getSalesByProduct,
} = require('../controllers/salesController');

const router = express.Router();

// Task 4 Sales endpoints
router.post('/', recordSale);
router.get('/', getAllSales);
router.get('/product/:productId', getSalesByProduct);

module.exports = router;
