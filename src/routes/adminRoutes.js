const express = require('express');
const {
  requireAdminSecret,
  createStoreManager,
  revokeUpdateFromStoreManager,
  grantDeleteOnSales,
} = require('../controllers/adminController');

const router = express.Router();

router.use(requireAdminSecret);

// Tasks 14–16 administrative permission endpoints
router.post('/create-store-manager', createStoreManager);
router.post('/revoke-update', revokeUpdateFromStoreManager);
router.post('/grant-delete-sales', grantDeleteOnSales);

module.exports = router;
