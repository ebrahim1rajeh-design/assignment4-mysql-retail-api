# Part 2: Schema Mapping (ERD to Relational Schema)

## Given ERD Summary
- **User** entity:
  - `id` (Primary Key)
  - `userName` (Composite Attribute: `firstName`, `lastName`)
  - `phone`
  - `email` (Unique)
  - `role`
  - `password`
- **Product** entity:
  - `id` (Primary Key)
  - `name`
  - `stock`
  - `isDeleted`
  - `price`
- **Relationship `Own`**:
  - `User` (**1**) — `Own` — `Product` (**N**)
  - Since it is a **1:N** relationship, the Primary Key of the `1` side (`User.id`) is added as a Foreign Key (`user_id`) in the `N` side (`Product` table).

---

## Relational Schema Mapping

### 1. `Users` Table
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `id` | `INT` | `PRIMARY KEY, AUTO_INCREMENT` |
| `firstName` | `VARCHAR(100)` | `NOT NULL` |
| `lastName` | `VARCHAR(100)` | `NOT NULL` |
| `phone` | `VARCHAR(20)` | |
| `email` | `VARCHAR(255)` | `UNIQUE, NOT NULL` |
| `role` | `VARCHAR(50)` | `NOT NULL` |
| `password` | `VARCHAR(255)` | `NOT NULL` |

### 2. `Products` Table
| Column | Type | Constraints |
| :--- | :--- | :--- |
| `id` | `INT` | `PRIMARY KEY, AUTO_INCREMENT` |
| `name` | `VARCHAR(255)` | `NOT NULL` |
| `stock` | `INT` | `NOT NULL, DEFAULT 0` |
| `isDeleted` | `BOOLEAN` | `DEFAULT FALSE` |
| `price` | `DECIMAL(10, 2)` | `NOT NULL` |
| `user_id` | `INT` | `FOREIGN KEY REFERENCES Users(id)` |

---

## Visual Schema Diagram (Mermaid)

```mermaid
erDiagram
    USERS {
        int id PK
        string firstName "from userName"
        string lastName "from userName"
        string phone
        string email UK
        string role
        string password
    }

    PRODUCTS {
        int id PK
        string name
        int stock
        boolean isDeleted
        decimal price
        int user_id FK
    }

    USERS ||--o{ PRODUCTS : owns
```

---

## SQL Implementation

```sql
CREATE TABLE Users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(255) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL DEFAULT 'user',
    password VARCHAR(255) NOT NULL
);

CREATE TABLE Products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    isDeleted BOOLEAN NOT NULL DEFAULT FALSE,
    price DECIMAL(10, 2) NOT NULL,
    user_id INT,
    CONSTRAINT fk_product_user FOREIGN KEY (user_id) REFERENCES Users(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);
```
