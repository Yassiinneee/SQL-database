<div align="center">

# 🗄️ SQL Database Design Project

### **Enterprise Database Modeling & Schema Design**

*A comprehensive relational database design for an e-commerce and subscription management platform.*

![Database](DB%20building.png)

</div>

---

# 📖 Overview

This project focuses on designing a robust, scalable, and normalized relational database for a modern business platform. The database supports customer management, product cataloging, order processing, subscriptions, invoicing, inventory management, warehousing, shipping, and auditing.

The schema follows relational database design best practices, ensuring data integrity, normalization, and efficient relationships between entities.

---

# ✨ Features

- 👥 Customer Management
- 📍 Multiple Customer Addresses
- 📦 Product Catalog
- 🏷️ Product Categories
- 💰 Historical Product Pricing
- 🛒 Order Management
- 📄 Order Items
- 💳 Payment Tracking
- 🧾 Invoice Management
- 🔄 Subscription System
- 📋 Subscription Plans
- 🏬 Warehouse Management
- 📦 Inventory Tracking
- 🚚 Shipment Management
- 📦 Shipment Items
- 📝 Audit Logging

---

# 🏗️ Database Architecture

The system is composed of multiple interconnected entities that model real-world business operations.

## Core Modules

### Customer Module

- Customer Information
- Customer Addresses

### Product Module

- Products
- Product Categories
- Product Pricing History

### Sales Module

- Orders
- Order Items
- Payments

### Subscription Module

- Subscription Plans
- Customer Subscriptions
- Invoices

### Inventory Module

- Warehouses
- Inventory

### Logistics Module

- Shipments
- Shipment Items

### Monitoring Module

- Audit Logs

---

# 🗂️ Entity Relationship Overview

The database contains the following main entities:

| Entity | Description |
|---------|-------------|
| Customer | Stores customer information |
| Address | Customer addresses |
| Product | Product catalog |
| Product_Category | Product classification |
| Product_Price | Product pricing history |
| Order | Customer orders |
| Order_Item | Products inside an order |
| Payment | Order payment records |
| Subscription | Customer subscriptions |
| Subscription_Plan | Subscription plans |
| Invoice | Billing information |
| Warehouse | Product storage locations |
| Inventory | Product stock per warehouse |
| Shipment | Order shipments |
| Shipment_Item | Products within shipments |
| Audit_Log | System activity logs |

---

# 🔗 Entity Relationships

| Relationship | Cardinality |
|-------------|-------------|
| Customer → Address | One-to-Many |
| Customer → Order | One-to-Many |
| Customer → Subscription | One-to-Many |
| Order → Order_Item | One-to-Many |
| Order → Payment | One-to-Many |
| Order → Shipment | One-to-Many |
| Shipment → Shipment_Item | One-to-Many |
| Product → Product_Category | Many-to-One |
| Product → Product_Price | One-to-Many |
| Product → Inventory | One-to-Many |
| Warehouse → Inventory | One-to-Many |
| Subscription → Invoice | One-to-Many |

---

# 🧱 Database Design Principles

The schema is designed according to industry-standard relational database principles:

- Primary Keys (PK)
- Foreign Keys (FK)
- Referential Integrity
- Entity Normalization
- Reduced Data Redundancy
- Historical Data Preservation
- Scalable Relationships
- Modular Design

---

# 📊 Business Rules

The following assumptions were incorporated into the database design:

- Customers may have multiple addresses.
- Products belong to a single category.
- Product prices may change over time while preserving pricing history.
- Orders can contain multiple products.
- Orders may receive multiple payments.
- Orders can be shipped in multiple shipments.
- Inventory is managed independently for each warehouse.
- Customers can own multiple subscriptions.
- Subscription billing generates invoices automatically.
- Critical operations are tracked through audit logs.

---

# 📁 Project Structure

```
SQL-database-main/
│
├── DB building.png        # Database schema diagram
├── execution.png          # Database execution screenshot
├── buildcore.js           # Supporting script
├── buildcore.txt          # Database design documentation
└── README.md
```

---

# 🖼️ Database Schema

The following diagram illustrates the overall database structure and relationships.

> **DB building.png**

---

# 🚀 Getting Started

1. Clone the repository.

```bash
git clone https://github.com/your-username/SQL-database-main.git
```

2. Open the project folder.

```bash
cd SQL-database-main
```

3. Review the database schema.

- `DB building.png`

4. Read the complete design documentation.

- `buildcore.txt`

5. Use the schema as a blueprint to implement the database in your preferred SQL database management system (MySQL, PostgreSQL, SQL Server, Oracle, etc.).

---

# 💡 Technologies

- SQL Database Design
- Relational Database Modeling
- Entity Relationship Modeling (ERD)
- Database Normalization
- Foreign Key Constraints

---

# 🎯 Learning Objectives

This project demonstrates:

- Relational database modeling
- Entity relationship design
- Database normalization
- Business rule implementation
- Primary and foreign key relationships
- Inventory management modeling
- Subscription system design
- Order processing workflows
- Audit logging strategies

---

# 📚 Future Improvements

Potential enhancements include:

- User authentication tables
- Role-based access control
- Coupon and discount system
- Tax calculation module
- Supplier management
- Purchase orders
- Product reviews
- Returns and refunds
- Multi-currency support
- Analytics and reporting tables

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

# 📄 License

This project is intended for educational and learning purposes.

---

<div align="center">

### ⭐ If you found this project helpful, consider giving it a star!

**Designed with SQL Database Best Practices**

</div>
