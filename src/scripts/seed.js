const { initDatabase, pool } = require('../config/db');

async function runSeed() {
  await initDatabase();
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
    console.log('Seed completed: FreshFoods, Milk, Bread, Eggs, and 1 Milk sale inserted.');
  } catch (err) {
    await connection.rollback();
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    connection.release();
    await pool.end();
  }
}

runSeed();
