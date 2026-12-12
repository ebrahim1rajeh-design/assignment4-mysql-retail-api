const express = require('express');
const {
  addCategoryColumn,
  removeCategoryColumn,
  modifyContactNumber,
  setProductNameNotNull,
  seedInitialData,
} = require('../controllers/schemaController');

const router = express.Router();

// Task 5 schema modification endpoints
router.post('/products/add-category', addCategoryColumn);
router.delete('/products/remove-category', removeCategoryColumn);
router.patch('/suppliers/modify-contact', modifyContactNumber);
router.patch('/products/product-name-not-null', setProductNameNotNull);

// Task 6 initialization / seed endpoint
router.post('/seed', seedInitialData);

module.exports = router;
