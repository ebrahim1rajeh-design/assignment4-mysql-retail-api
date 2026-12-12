-- Tasks 14, 15, and 16: MySQL User & Permissions Management

-- Task 14: Create user 'store_manager' and grant SELECT, INSERT, UPDATE on all tables
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'StoreManager@123';
GRANT SELECT, INSERT, UPDATE ON retail_store_db.* TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Task 15: Revoke UPDATE permission from 'store_manager'
REVOKE UPDATE ON retail_store_db.* FROM 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Task 16: Grant DELETE permission to 'store_manager' only on the Sales table
GRANT DELETE ON retail_store_db.Sales TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;
