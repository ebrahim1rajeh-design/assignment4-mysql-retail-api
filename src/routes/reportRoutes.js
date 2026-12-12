const express = require('express');
const {
  getTotalQuantitySoldPerProduct,
  getHighestStockProduct,
  getSuppliersStartingWithF,
  getUnsoldProducts,
  getSalesWithProductDetails,
} = require('../controllers/reportController');

const router = express.Router();

// Tasks 9–13 reporting endpoints
router.get('/total-sales-per-product', getTotalQuantitySoldPerProduct);
router.get('/highest-stock-product', getHighestStockProduct);
router.get('/suppliers-starting-with-f', getSuppliersStartingWithF);
router.get('/unsold-products', getUnsoldProducts);
router.get('/sales-details', getSalesWithProductDetails);

module.exports = router;
