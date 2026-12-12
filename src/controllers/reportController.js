const { pool } = require('../config/db');

/**
 * Task 9: Total quantity sold for each product using SQL aggregate functions.
 */
async function getTotalQuantitySoldPerProduct(req, res, next) {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.ProductID,
        p.ProductName,
        COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
    `);
    res.json({ report: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * Task 10: Product with the highest stock quantity.
 */
async function getHighestStockProduct(req, res, next) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1'
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'No products found.' });
    }
    res.json({ product: rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * Task 11: Suppliers whose names start with 'F'.
 */
async function getSuppliersStartingWithF(req, res, next) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"
    );
    res.json({ count: rows.length, suppliers: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * Task 12: All products that have never been sold.
 */
async function getUnsoldProducts(req, res, next) {
  try {
    const [rows] = await pool.query(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      WHERE s.SaleID IS NULL
    `);
    res.json({ count: rows.length, products: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * Task 13: All sales including Product name, Quantity sold, and Sale date using SQL JOIN.
 */
async function getSalesWithProductDetails(req, res, next) {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.ProductName,
        s.QuantitySold,
        s.SaleDate
      FROM Sales s
      INNER JOIN Products p ON s.ProductID = p.ProductID
    `);
    res.json({ count: rows.length, sales: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getTotalQuantitySoldPerProduct,
  getHighestStockProduct,
  getSuppliersStartingWithF,
  getUnsoldProducts,
  getSalesWithProductDetails,
};
