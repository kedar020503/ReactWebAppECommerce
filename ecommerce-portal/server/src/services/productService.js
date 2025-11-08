const { ScanCommand, UpdateCommand, DeleteCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');
const { documentClient } = require('../config/dynamo');
const { productsTable } = require('../config/tables');

async function getAllProducts() {
  const result = await documentClient.send(
    new ScanCommand({
      TableName: productsTable,
      FilterExpression: '#status = :status',
      ExpressionAttributeNames: { '#status': 'status' },
      ExpressionAttributeValues: { ':status': 'active' },
    })
  );

  return result.Items || [];
}

async function getProductById(productId) {
  const result = await documentClient.send(
    new GetCommand({ TableName: productsTable, Key: { productId } })
  );
  return result.Item || null;
}

async function deactivateProduct(productId, reason = 'Removed by admin') {
  const result = await documentClient.send(
    new UpdateCommand({
      TableName: productsTable,
      Key: { productId },
      UpdateExpression: 'SET #status = :status, removalReason = :reason',
      ExpressionAttributeNames: { '#status': 'status' },
      ExpressionAttributeValues: {
        ':status': 'removed',
        ':reason': reason,
      },
      ReturnValues: 'ALL_NEW',
    })
  );

  return result.Attributes;
}

async function deleteProduct(productId) {
  await documentClient.send(new DeleteCommand({ TableName: productsTable, Key: { productId } }));
  return true;
}

module.exports = {
  getAllProducts,
  getProductById,
  deactivateProduct,
  deleteProduct,
};

