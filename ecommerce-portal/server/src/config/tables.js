const requiredEnv = [
  'DYNAMODB_VENDORS_TABLE',
  'DYNAMODB_USERS_TABLE',
  'DYNAMODB_PRODUCTS_TABLE',
  'DYNAMODB_ORDERS_TABLE',
  'JWT_SECRET',
];

requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    console.warn(`${key} is not defined in environment variables.`);
  }
});

module.exports = {
  vendorsTable: process.env.DYNAMODB_VENDORS_TABLE,
  usersTable: process.env.DYNAMODB_USERS_TABLE,
  productsTable: process.env.DYNAMODB_PRODUCTS_TABLE,
  ordersTable: process.env.DYNAMODB_ORDERS_TABLE,
  jwtSecret: process.env.JWT_SECRET || 'development-secret',
};

