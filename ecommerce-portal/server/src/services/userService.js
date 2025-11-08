const { v4: uuid } = require('uuid');
const { PutCommand, QueryCommand, UpdateCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');
const { documentClient } = require('../config/dynamo');
const { usersTable, productsTable } = require('../config/tables');
const { hashPassword, comparePassword, createToken } = require('../utils/auth');

async function registerUser({ name, email, password, address, phone }) {
  const result = await documentClient.send(
    new QueryCommand({
      TableName: usersTable,
      IndexName: 'email-index',
      KeyConditionExpression: '#email = :email',
      ExpressionAttributeNames: { '#email': 'email' },
      ExpressionAttributeValues: { ':email': email },
      Limit: 1,
    })
  );

  if (result.Items?.length) {
    throw new Error('User with this email already exists');
  }

  const userId = uuid();
  const passwordHash = await hashPassword(password);

  const item = {
    userId,
    name,
    email,
    passwordHash,
    address,
    phone,
    createdAt: new Date().toISOString(),
    status: 'active',
    cart: [],
  };

  await documentClient.send(
    new PutCommand({
      TableName: usersTable,
      Item: item,
    })
  );

  const token = createToken({ userId, role: 'user' });

  return { userId, name, email, address, phone, token };
}

async function loginUser({ email, password }) {
  const result = await documentClient.send(
    new QueryCommand({
      TableName: usersTable,
      IndexName: 'email-index',
      KeyConditionExpression: '#email = :email',
      ExpressionAttributeNames: { '#email': 'email' },
      ExpressionAttributeValues: { ':email': email },
      Limit: 1,
    })
  );

  const user = result.Items?.[0];

  if (!user) {
    throw new Error('Invalid credentials');
  }

  const passwordValid = await comparePassword(password, user.passwordHash);

  if (!passwordValid) {
    throw new Error('Invalid credentials');
  }

  const token = createToken({ userId: user.userId, role: 'user' });

  return {
    userId: user.userId,
    name: user.name,
    email: user.email,
    address: user.address,
    phone: user.phone,
    cart: user.cart || [],
    token,
  };
}

async function addToCart(userId, productId) {
  // Validate product
  const product = await documentClient.send(
    new GetCommand({ TableName: productsTable, Key: { productId } })
  );

  if (!product.Item) {
    throw new Error('Product not found');
  }

  const updateResult = await documentClient.send(
    new UpdateCommand({
      TableName: usersTable,
      Key: { userId },
      UpdateExpression: 'SET cart = list_append(if_not_exists(cart, :emptyList), :product)',
      ExpressionAttributeValues: {
        ':product': [{ productId, addedAt: new Date().toISOString() }],
        ':emptyList': [],
      },
      ReturnValues: 'ALL_NEW',
    })
  );

  return updateResult.Attributes.cart;
}

async function getUserById(userId) {
  const result = await documentClient.send(
    new GetCommand({ TableName: usersTable, Key: { userId } })
  );

  return result.Item || null;
}

module.exports = {
  registerUser,
  loginUser,
  addToCart,
  getUserById,
};

