# Assignment 4 — MySQL, ERD, Schema Mapping & Node.js RESTful API

Complete solution for **Route Academy Assignment 4**.

## Project Structure

- [part1_erd/README.md](part1_erd/README.md) — **Part 1:** Musicana Records ERD Diagram (entities, attributes, cardinalities, Mermaid diagram).
- [part2_mapping/README.md](part2_mapping/README.md) — **Part 2:** Schema Mapping (User & Product ERD to Relational Schema + SQL).
- [src/](src/) — **Part 3:** Node.js + Express.js + `mysql2/promise` RESTful API for the Retail Store.
- [sql/](sql/) — Standalone SQL scripts for schema creation and user permissions (Tasks 14–16).
- [bonus.txt](bonus.txt) — **Bonus:** LeetCode 1581 (*Customer Who Visited but Did Not Make Any Transactions*) MySQL solution.
- [requests.http](requests.http) — Ready-to-run HTTP requests for VS Code REST Client.

---

## Setup & Running (Part 3)

1. **Ensure MySQL is running** on `localhost:3306` (e.g., MySQL Server, XAMPP, WAMP, or Docker).
2. **Configure environment variables** in `.env` (already pre-created from `.env.example`):
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=retail_store_db
   ADMIN_SECRET=store_admin_secret_2025
   STORE_MANAGER_PASSWORD=StoreManager@123
   ```
3. **Install dependencies & start server**:
   ```bash
   npm install
   npm start
   ```
   On startup, the API automatically creates `retail_store_db` and the `Suppliers`, `Products`, and `Sales` tables if they do not exist.
4. **Seed initial data (Task 6)**:
   - Either run `npm run seed`
   - Or send `POST http://localhost:3000/api/schema/seed`

---

## API Endpoints Summary

### Products (`/api/products`)
- `POST /api/products` — Create a product
- `GET /api/products` — Retrieve all products
- `GET /api/products/:id` — Retrieve a product by ID
- `PUT /api/products/:id` — Update a product
- `DELETE /api/products/:id` — Delete a product
- `PATCH /api/products/update-bread-price` — Update `'Bread'` price to `25.00` (Task 7)
- `DELETE /api/products/delete-eggs` — Delete `'Eggs'` (Task 8)

### Suppliers (`/api/suppliers`)
- `POST /api/suppliers` — Create a supplier
- `GET /api/suppliers` — Retrieve all suppliers
- `PUT /api/suppliers/:id` — Update supplier information
- `DELETE /api/suppliers/:id` — Delete a supplier

### Sales (`/api/sales`)
- `POST /api/sales` — Record a sale
- `GET /api/sales` — Retrieve all sales
- `GET /api/sales/product/:productId` — Retrieve sales for a specific product

### Schema & Seed (`/api/schema`)
- `POST /api/schema/products/add-category` — Add `Category` column to `Products`
- `DELETE /api/schema/products/remove-category` — Remove `Category` column
- `PATCH /api/schema/suppliers/modify-contact` — Change `ContactNumber` to `VARCHAR(15)`
- `PATCH /api/schema/products/product-name-not-null` — Add `NOT NULL` to `ProductName`
- `POST /api/schema/seed` — Insert initial data (FreshFoods, Milk, Bread, Eggs, 1 Milk sale)

### Reports (`/api/reports`)
- `GET /api/reports/total-sales-per-product` — Total quantity sold per product (`SUM`)
- `GET /api/reports/highest-stock-product` — Product with highest stock quantity
- `GET /api/reports/suppliers-starting-with-f` — Suppliers starting with `'F'`
- `GET /api/reports/unsold-products` — Products never sold
- `GET /api/reports/sales-details` — Sales with product name, quantity sold, sale date (`JOIN`)

### Admin Permissions (`/api/admin`, requires `x-admin-secret` header)
- `POST /api/admin/create-store-manager` — Create `store_manager` & grant `SELECT, INSERT, UPDATE`
- `POST /api/admin/revoke-update` — Revoke `UPDATE` from `store_manager`
- `POST /api/admin/grant-delete-sales` — Grant `DELETE` on `Sales` only
