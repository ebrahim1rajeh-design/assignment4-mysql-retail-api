const express = require('express');
require('dotenv').config();

const { initDatabase } = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const supplierRoutes = require('./routes/supplierRoutes');
const salesRoutes = require('./routes/salesRoutes');
const schemaRoutes = require('./routes/schemaRoutes');
const reportRoutes = require('./routes/reportRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Retail Store RESTful API (Assignment 4)',
    endpoints: {
      products: '/api/products',
      suppliers: '/api/suppliers',
      sales: '/api/sales',
      schema: '/api/schema',
      reports: '/api/reports',
      admin: '/api/admin',
    },
  });
});

app.use('/api/products', productRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/schema', schemaRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
  });
});

async function startServer() {
  try {
    await initDatabase();
  } catch (err) {
    console.warn(
      'Warning: Could not connect to MySQL during startup. Ensure MySQL is running and .env is configured.',
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = app;
