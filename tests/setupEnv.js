require('dotenv').config();

if (
  !process.env.DATABASE_URL &&
  !process.env.DB_HOST &&
  !process.env.DB_NAME &&
  !process.env.DB_USER
) {
  process.env.DB_HOST = 'localhost';
  process.env.DB_PORT = '5432';
  process.env.DB_USER = 'postgres';
  process.env.DB_PASSWORD = '5432';
  process.env.DB_NAME = 'ecommerce_test';
}
