const { pool } = require('../config/db');

/**
 * Add Category column to Products table (Task 5.1).
 */
async function addCategoryColumn(req, res, next) {
  try {
    await pool.query('ALTER TABLE Products ADD COLUMN Category VARCHAR(100)');
    res.json({ message: 'Category column added to Products table.' });
  } catch (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
      return res.status(409).json({ message: 'Category column already exists.' });
    }
    next(err);
  }
}

/**
 * Remove Category column from Products table (Task 5.2).
 */
async function removeCategoryColumn(req, res, next) {
  try {
    await pool.query('ALTER TABLE Products DROP COLUMN Category');
    res.json({ message: 'Category column removed from Products table.' });
  } catch (err) {
    if (err.code === 'ER_CANT_DROP_FIELD_OR_KEY') {
      return res.status(404).json({ message: 'Category column does not exist.' });
    }
    next(err);
  }
}

/**
 * Change ContactNumber in Suppliers table to VARCHAR(15) (Task 5.3).
 */
async function modifyContactNumber(req, res, next) {
  try {
    await pool.query('ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)');
    res.json({ message: 'Suppliers.ContactNumber changed to VARCHAR(15).' });
  } catch (err) {
    next(err);
  }
}

/**
 * Add NOT NULL constraint to ProductName in Products table (Task 5.4).
 */
async function setProductNameNotNull(req, res, next) {
  try {
    await pool.query('ALTER TABLE Products MODIFY COLUMN ProductName TEXT NOT NULL');
    res.json({ message: 'NOT NULL constraint added to Products.ProductName.' });
  } catch (err) {
    next(err);
  }
}

/**
 * Insert initial data (Task 6):
 * - Supplier 'FreshFoods' ('01001234567')
 * - Products 'Milk' (15.00, 50), 'Bread' (10.00, 30), 'Eggs' (20.00, 40)
 * - Sale of 2 units of 'Milk' on '2025-05-20'
 */
async function seedInitialData(req, res, next) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [supplierResult] = await connection.query(
      "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES ('FreshFoods', '01001234567')"
    );
    const supplierId = supplierResult.insertId;

    const [milkResult] = await connection.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES ('Milk', 15.00, 50, ?)",
      [supplierId]
    );
    const milkId = milkResult.insertId;

    await connection.query(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES ('Bread', 10.00, 30, ?), ('Eggs', 20.00, 40, ?)",
      [supplierId, supplierId]
    );

    await connection.query(
      "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, 2, '2025-05-20')",
      [milkId]
    );

    await connection.commit();
    res.status(201).json({
      message: 'Initial data seeded successfully.',
      supplierId,
      milkProductId: milkId,
    });
  } catch (err) {
    await connection.rollback();
    next(err);
  } finally {
    connection.release();
  }
}

module.exports = {
  addCategoryColumn,
  removeCategoryColumn,
  modifyContactNumber,
  setProductNameNotNull,
  seedInitialData,
};
