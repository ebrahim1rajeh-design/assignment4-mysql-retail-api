const mysql = require('mysql2/promise');
require('dotenv').config();

const DB_NAME = process.env.DB_NAME || 'retail_store_db';

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

/**
 * Pool bound to the target retail store database.
 */
const pool = mysql.createPool({
  ...dbConfig,
  database: DB_NAME,
});

/**
 * Initializes the database (if it does not exist) and creates
 * the Suppliers, Products, and Sales tables with PK/FK constraints.
 */
async function initDatabase() {
  const connection = await mysql.createConnection(dbConfig);
  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.query(`USE \`${DB_NAME}\``);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Suppliers (
        SupplierID INT PRIMARY KEY AUTO_INCREMENT,
        SupplierName TEXT,
        ContactNumber TEXT
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Products (
        ProductID INT PRIMARY KEY AUTO_INCREMENT,
        ProductName TEXT,
        Price DECIMAL(10, 2),
        StockQuantity INT,
        SupplierID INT,
        CONSTRAINT fk_product_supplier
          FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS Sales (
        SaleID INT PRIMARY KEY AUTO_INCREMENT,
        ProductID INT,
        QuantitySold INT,
        SaleDate DATE,
        CONSTRAINT fk_sale_product
          FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
          ON DELETE CASCADE
          ON UPDATE CASCADE
      )
    `);

    console.log(`Database "${DB_NAME}" and tables (Suppliers, Products, Sales) are ready.`);
  } finally {
    await connection.end();
  }
}

module.exports = {
  pool,
  initDatabase,
  DB_NAME,
};
