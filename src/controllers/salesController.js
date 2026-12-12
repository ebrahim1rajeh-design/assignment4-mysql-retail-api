const { pool } = require('../config/db');

/**
 * Record a new sale (Task 4).
 */
async function recordSale(req, res, next) {
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body;
    if (!ProductID || QuantitySold === undefined || !SaleDate) {
      return res.status(400).json({
        message: 'ProductID, QuantitySold, and SaleDate are required.',
      });
    }

    const [products] = await pool.query('SELECT * FROM Products WHERE ProductID = ?', [ProductID]);
    if (products.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const [result] = await pool.query(
      'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
      [ProductID, QuantitySold, SaleDate]
    );

    res.status(201).json({
      message: 'Sale recorded successfully.',
      SaleID: result.insertId,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retrieve all sales (Task 4).
 */
async function getAllSales(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM Sales');
    res.json({ count: rows.length, sales: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * Retrieve sales for a specific product (Task 4).
 */
async function getSalesByProduct(req, res, next) {
  try {
    const { productId } = req.params;
    const [rows] = await pool.query('SELECT * FROM Sales WHERE ProductID = ?', [productId]);
    res.json({ count: rows.length, sales: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  recordSale,
  getAllSales,
  getSalesByProduct,
};
