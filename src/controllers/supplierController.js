const { pool } = require('../config/db');

/**
 * Create a new supplier (Task 3).
 */
async function createSupplier(req, res, next) {
  try {
    const { SupplierName, ContactNumber } = req.body;
    if (!SupplierName || !ContactNumber) {
      return res.status(400).json({ message: 'SupplierName and ContactNumber are required.' });
    }

    const [result] = await pool.query(
      'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      [SupplierName, ContactNumber]
    );

    res.status(201).json({
      message: 'Supplier created successfully.',
      SupplierID: result.insertId,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * Retrieve all suppliers (Task 3).
 */
async function getAllSuppliers(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM Suppliers');
    res.json({ count: rows.length, suppliers: rows });
  } catch (err) {
    next(err);
  }
}

/**
 * Update supplier information by ID (Task 3).
 */
async function updateSupplier(req, res, next) {
  try {
    const { id } = req.params;
    const { SupplierName, ContactNumber } = req.body;

    const [existing] = await pool.query('SELECT * FROM Suppliers WHERE SupplierID = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Supplier not found.' });
    }

    const current = existing[0];
    await pool.query(
      'UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?',
      [SupplierName ?? current.SupplierName, ContactNumber ?? current.ContactNumber, id]
    );

    res.json({ message: 'Supplier updated successfully.' });
  } catch (err) {
    next(err);
  }
}

/**
 * Delete a supplier by ID (Task 3).
 */
async function deleteSupplier(req, res, next) {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM Suppliers WHERE SupplierID = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Supplier not found.' });
    }
    res.json({ message: 'Supplier deleted successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createSupplier,
  getAllSuppliers,
  updateSupplier,
  deleteSupplier,
};
