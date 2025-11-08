const { ScanCommand, UpdateCommand } = require('@aws-sdk/lib-dynamodb');
const { documentClient } = require('../config/dynamo');
const { vendorsTable, usersTable, productsTable } = require('../config/tables');

async function listVendors() {
  const result = await documentClient.send(
    new ScanCommand({
      TableName: vendorsTable,
    })
  );

  return result.Items || [];
}

async function blacklistUser(userId, reason) {
  const result = await documentClient.send(
    new UpdateCommand({
      TableName: usersTable,
      Key: { userId },
      UpdateExpression: 'SET #status = :status, blacklistReason = :reason',
      ExpressionAttributeNames: { '#status': 'status' },
      ExpressionAttributeValues: {
        ':status': 'blacklisted',
        ':reason': reason,
      },
      ReturnValues: 'ALL_NEW',
    })
  );

  return result.Attributes;
}

async function blacklistProduct(productId, reason) {
  const result = await documentClient.send(
    new UpdateCommand({
      TableName: productsTable,
      Key: { productId },
      UpdateExpression: 'SET #status = :status, blacklistReason = :reason',
      ExpressionAttributeNames: { '#status': 'status' },
      ExpressionAttributeValues: {
        ':status': 'blacklisted',
        ':reason': reason,
      },
      ReturnValues: 'ALL_NEW',
    })
  );

  return result.Attributes;
}

module.exports = {
  listVendors,
  blacklistUser,
  blacklistProduct,
};

