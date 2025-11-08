const { v4: uuid } = require('uuid');
const { PutCommand, GetCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');
const { documentClient } = require('../config/dynamo');
const { vendorsTable, productsTable, ordersTable } = require('../config/tables');
const { hashPassword, comparePassword, createToken } = require('../utils/auth');
const { PRODUCT_TAGS } = require('../constants/productTags');

async function registerVendor({ name, email, password, company, phone }) {
  const vendorId = uuid();

  const existing = await documentClient.send(
    new QueryCommand({
      TableName: vendorsTable,
      IndexName: 'email-index',
      KeyConditionExpression: '#email = :email',
      ExpressionAttributeNames: { '#email': 'email' },
      ExpressionAttributeValues: { ':email': email },
      Limit: 1,
    })
  );

  if (existing.Items && existing.Items.length > 0) {
    throw new Error('Vendor with this email already exists');
  }

  const passwordHash = await hashPassword(password);

  const vendorItem = {
    vendorId,
    name,
    email,
    passwordHash,
    company,
    phone,
    createdAt: new Date().toISOString(),
    status: 'active',
  };

  await documentClient.send(
    new PutCommand({
      TableName: vendorsTable,
      Item: vendorItem,
    })
  );

  const token = createToken({ vendorId, role: 'vendor' });

  return { vendorId, name, email, company, phone, token };
}

async function loginVendor({ email, password }) {
  const result = await documentClient.send(
    new QueryCommand({
      TableName: vendorsTable,
      IndexName: 'email-index',
      KeyConditionExpression: '#email = :email',
      ExpressionAttributeNames: { '#email': 'email' },
      ExpressionAttributeValues: { ':email': email },
      Limit: 1,
    })
  );

  const vendor = result.Items?.[0];

  if (!vendor) {
    throw new Error('Invalid credentials');
  }

  const passwordValid = await comparePassword(password, vendor.passwordHash);

  if (!passwordValid) {
    throw new Error('Invalid credentials');
  }

  const token = createToken({ vendorId: vendor.vendorId, role: 'vendor' });

  return {
    vendorId: vendor.vendorId,
    name: vendor.name,
    email: vendor.email,
    company: vendor.company,
    phone: vendor.phone,
    token,
  };
}

async function addProduct({ vendorId, name, description, price, images = [], tag }) {
  if (!PRODUCT_TAGS.includes(tag)) {
    throw new Error('Invalid product tag');
  }

  const productId = uuid();

  const product = {
    productId,
    vendorId,
    name,
    description,
    price,
    images,
    tag,
    status: 'active',
    createdAt: new Date().toISOString(),
  };

  await documentClient.send(
    new PutCommand({
      TableName: productsTable,
      Item: product,
    })
  );

  return product;
}

async function getVendorProducts(vendorId) {
  const result = await documentClient.send(
    new QueryCommand({
      TableName: productsTable,
      IndexName: 'vendor-index',
      KeyConditionExpression: 'vendorId = :vendorId',
      ExpressionAttributeValues: {
        ':vendorId': vendorId,
      },
    })
  );

  return result.Items || [];
}

async function getVendorInsights(vendorId) {
  const ordersResult = await documentClient.send(
    new QueryCommand({
      TableName: ordersTable,
      IndexName: 'vendor-index',
      KeyConditionExpression: 'vendorId = :vendorId',
      ExpressionAttributeValues: { ':vendorId': vendorId },
    })
  );

  const totalOrders = ordersResult.Count || 0;
  const totalRevenue = (ordersResult.Items || []).reduce((acc, order) => acc + (order.totalAmount || 0), 0);

  return {
    totalOrders,
    totalRevenue,
  };
}

async function getVendorById(vendorId) {
  const result = await documentClient.send(
    new GetCommand({
      TableName: vendorsTable,
      Key: { vendorId },
    })
  );

  return result.Item || null;
}

module.exports = {
  registerVendor,
  loginVendor,
  addProduct,
  getVendorProducts,
  getVendorInsights,
  getVendorById,
};

