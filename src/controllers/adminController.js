const { pool, DB_NAME } = require('../config/db');

/**
 * Middleware to verify the administrative secret header.
 */
function requireAdminSecret(req, res, next) {
  const expected = process.env.ADMIN_SECRET;
  const provided = req.headers['x-admin-secret'];
  if (!expected || provided !== expected) {
    return res.status(403).json({ message: 'Forbidden: invalid or missing x-admin-secret header.' });
  }
  next();
}

/**
 * Task 14: Create MySQL user 'store_manager' and grant SELECT, INSERT, UPDATE on all tables.
 */
async function createStoreManager(req, res, next) {
  try {
    const password = process.env.STORE_MANAGER_PASSWORD || 'StoreManager@123';
    await pool.query(
      "CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY ?",
      [password]
    );
    await pool.query(
      `GRANT SELECT, INSERT, UPDATE ON \`${DB_NAME}\`.* TO 'store_manager'@'localhost'`
    );
    await pool.query('FLUSH PRIVILEGES');

    res.status(201).json({
      message: `User 'store_manager'@'localhost' created and granted SELECT, INSERT, UPDATE on ${DB_NAME}.*`,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Task 15: Revoke UPDATE permission from 'store_manager'.
 */
async function revokeUpdateFromStoreManager(req, res, next) {
  try {
    await pool.query(
      `REVOKE UPDATE ON \`${DB_NAME}\`.* FROM 'store_manager'@'localhost'`
    );
    await pool.query('FLUSH PRIVILEGES');

    res.json({
      message: `UPDATE permission revoked from 'store_manager'@'localhost' on ${DB_NAME}.*`,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Task 16: Grant DELETE permission to 'store_manager' only on the Sales table.
 */
async function grantDeleteOnSales(req, res, next) {
  try {
    await pool.query(
      `GRANT DELETE ON \`${DB_NAME}\`.Sales TO 'store_manager'@'localhost'`
    );
    await pool.query('FLUSH PRIVILEGES');

    res.json({
      message: `DELETE permission granted to 'store_manager'@'localhost' on ${DB_NAME}.Sales`,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  requireAdminSecret,
  createStoreManager,
  revokeUpdateFromStoreManager,
  grantDeleteOnSales,
};
