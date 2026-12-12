const express = require('express');
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateBreadPrice,
  deleteEggsProduct,
} = require('../controllers/productController');

const router = express.Router();

// Task 7 & Task 8 specific endpoints (placed before /:id)
router.patch('/update-bread-price', updateBreadPrice);
router.delete('/delete-eggs', deleteEggsProduct);

// Task 2 CRUD endpoints
router.post('/', createProduct);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
