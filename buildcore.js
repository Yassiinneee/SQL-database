const mysql = require('mysql2/promise');

/* ===============================
   Database connection
================================ */
const dbConfig = {
  host: 'localhost',
  user: 'root',          // change if needed
  password: '',          // change if needed
  database: 'buildcoreyassine',
  multipleStatements: true
};

/* ===============================
   Main runner
================================ */
async function runBuildCoreDB() {
  let connection;

  try {
    connection = await mysql.createConnection(dbConfig);

    await createTables(connection);
    await insertSeedData(connection);
    await runCoreAnalytics(connection);
    await runAdvancedAnalytics(connection);

    console.log('\n✅ All modules executed successfully');
  } catch (err) {
    console.error('\n❌ Error:', err.message);
  } finally {
    if (connection) await connection.end();
  }
}

/* ===============================
   MODULE 1 & 2 – Tables
================================ */
async function createTables(connection) {
  const sql = `
  CREATE TABLE IF NOT EXISTS Customer (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    tax_id VARCHAR(20) UNIQUE,
    phone VARCHAR(20),
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS Address (
    address_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    street VARCHAR(100),
    city VARCHAR(50),
    state VARCHAR(50),
    zip VARCHAR(20),
    country VARCHAR(50),
    is_default BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS Product_Category (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS Product (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES Product_Category(category_id)
  );

  CREATE TABLE IF NOT EXISTS Product_Price (
    price_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    price DECIMAL(10,2),
    valid_from DATETIME,
    valid_to DATETIME,
    FOREIGN KEY (product_id) REFERENCES Product(product_id)
  );

  CREATE TABLE IF NOT EXISTS \`Order\` (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('CREATED','PAID','SHIPPED','CANCELLED'),
    total_amount DECIMAL(10,2),
    address_id INT,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
    FOREIGN KEY (address_id) REFERENCES Address(address_id)
  );

  CREATE TABLE IF NOT EXISTS Order_Item (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    unit_price DECIMAL(10,2),
    FOREIGN KEY (order_id) REFERENCES \`Order\`(order_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES Product(product_id)
  );

  CREATE TABLE IF NOT EXISTS Payment (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    amount DECIMAL(10,2),
    payment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    payment_method VARCHAR(50),
    status ENUM('PENDING','COMPLETED','FAILED','REFUNDED'),
    FOREIGN KEY (order_id) REFERENCES \`Order\`(order_id)
  );

  CREATE TABLE IF NOT EXISTS Warehouse (
    warehouse_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE,
    location VARCHAR(100)
  );

  CREATE TABLE IF NOT EXISTS Inventory (
    inventory_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    warehouse_id INT,
    quantity INT,
    reorder_point INT,
    FOREIGN KEY (product_id) REFERENCES Product(product_id),
    FOREIGN KEY (warehouse_id) REFERENCES Warehouse(warehouse_id)
  );

  CREATE TABLE IF NOT EXISTS Shipment (
    shipment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    warehouse_id INT,
    shipment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('PENDING','SHIPPED','DELIVERED','RETURNED'),
    FOREIGN KEY (order_id) REFERENCES \`Order\`(order_id),
    FOREIGN KEY (warehouse_id) REFERENCES Warehouse(warehouse_id)
  );

  CREATE TABLE IF NOT EXISTS Shipment_Item (
    shipment_item_id INT AUTO_INCREMENT PRIMARY KEY,
    shipment_id INT,
    product_id INT,
    quantity INT,
    FOREIGN KEY (shipment_id) REFERENCES Shipment(shipment_id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES Product(product_id)
  );

  CREATE TABLE IF NOT EXISTS Subscription_Plan (
    plan_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE,
    description TEXT,
    monthly_fee DECIMAL(10,2)
  );

  CREATE TABLE IF NOT EXISTS Subscription (
    subscription_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    plan_id INT,
    start_date DATETIME,
    end_date DATETIME,
    status ENUM('ACTIVE','CANCELLED','SUSPENDED'),
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
    FOREIGN KEY (plan_id) REFERENCES Subscription_Plan(plan_id)
  );

  CREATE TABLE IF NOT EXISTS Invoice (
    invoice_id INT AUTO_INCREMENT PRIMARY KEY,
    subscription_id INT,
    issue_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    due_date DATETIME,
    total_amount DECIMAL(10,2),
    status ENUM('PENDING','PAID','OVERDUE','CANCELLED'),
    FOREIGN KEY (subscription_id) REFERENCES Subscription(subscription_id)
  );
  `;

  await connection.query(sql);
  console.log('✔ Tables created');
}

/* ===============================
   MODULE 3 – Seed data
================================ */
async function insertSeedData(connection) {
  const sql = `
  INSERT IGNORE INTO Customer (name,email,tax_id,phone) VALUES
  ('Acme Corp','contact@acme.com','TAX123','111'),
  ('Globex Inc','sales@globex.com','TAX456','222'),
  ('yassine klt','yass@gklt.com','TAX459','333');


  INSERT IGNORE INTO Product_Category (name) VALUES
  ('Building Materials'),('Tools');

  INSERT IGNORE INTO Product (name,category_id) VALUES
  ('Concrete',1),('Hammer',2);

  INSERT IGNORE INTO Product_Price (product_id,price,valid_from,valid_to) VALUES
  (1,10,'2024-01-01','2024-12-31'),
  (2,15,'2024-01-01','2024-12-31');
  `;

  await connection.query(sql);
  console.log('✔ Seed data inserted');
}

/* ===============================
   MODULE 4 – Core analytics
================================ */
async function runCoreAnalytics(connection) {
  const sql = `
  SELECT c.name, SUM(p.amount) total_paid
  FROM Customer c
  JOIN \`Order\` o ON c.customer_id=o.customer_id
  JOIN Payment p ON o.order_id=p.order_id
  WHERE p.status='COMPLETED'
  GROUP BY c.name;
  `;

  const [rows] = await connection.query(sql);
  console.log('\n📊 Core analytics');
  console.table(rows);
}

/* ===============================
   MODULE 5 – Advanced analytics
================================ */
async function runAdvancedAnalytics(connection) {
  const sql = `
  SELECT
    product_id,
    SUM(quantity*unit_price) revenue,
    RANK() OVER (ORDER BY SUM(quantity*unit_price) DESC) ranking
  FROM Order_Item
  GROUP BY product_id;
  `;

  const [rows] = await connection.query(sql);
  console.log('\n📈 Advanced analytics');
  console.table(rows);
}

/* ===============================
   RUN
================================ */
runBuildCoreDB();
