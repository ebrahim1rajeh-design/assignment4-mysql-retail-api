const { pool } = require('../config/db');

/**
 * Create a new product (Task 2).
 */
async function createProduct(req, res, next) {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;
    if (!ProductName || Price === undefined || StockQuantity === undefined || !SupplierID) {
      return res.status(400).json({
        message: 'ProductName, Price, StockQuantity, and SupplierID are required.',
      });
    }

    const [result] = await pool.query(
      'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
      [ProductName, Price, StockQuantity, SupplierID]
    );

    res.status(201).json({
      message: 'Product created successfully.',
      ProductID: result.insertId,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retrieve all products (Task 2).
 */
async function getAllProducts(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM Products');
    res.json({ count: rows.length, products: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * Retrieve a product by ID (Task 2).
 */
async function getProductById(req, res, next) {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

/**
 * Update a product by ID (Task 2).
 */
async function updateProduct(req, res, next) {
  try {
    const { id } = req.params;
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;

    const [existing] = await pool.query('SELECT * FROM Products WHERE ProductID = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const current = existing[0];
    await pool.query(
      'UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?',
      [
        ProductName ?? current.ProductName,
        Price ?? current.Price,
        StockQuantity ?? current.StockQuantity,
        SupplierID ?? current.SupplierID,
        id,
      ]
    );

    res.json({ message: 'Product updated successfully.' });
  } catch (err) {
    next(err);
  }
}

/**
 * Delete a product by ID (Task 2).
 */
async function deleteProduct(req, res, next) {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM Products WHERE ProductID = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.json({ message: 'Product deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

/**
 * Update the price of 'Bread' to 25.00 (Task 7).
 */
async function updateBreadPrice(req, res, next) {
  try {
    const [result] = await pool.query(
      "UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'"
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Bread' not found." });
    }
    res.json({ message: "Price of 'Bread' updated to 25.00.", affectedRows: result.affectedRows });
  } catch (err) {
    next(err);
  }
}

/**
 * Delete the product 'Eggs' (Task 8).
 */
async function deleteEggsProduct(req, res, next) {
  try {
    const [result] = await pool.query("DELETE FROM Products WHERE ProductName = 'Eggs'");
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product 'Eggs' not found." });
    }
    res.json({ message: "Product 'Eggs' deleted successfully.", affectedRows: result.affectedRows });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateBreadPrice,
  deleteEggsProduct,
};
