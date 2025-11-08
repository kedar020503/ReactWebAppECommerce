const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');

const REGION = process.env.AWS_REGION;

if (!REGION) {
  console.warn('AWS_REGION is not set. DynamoDB client may not initialize correctly.');
}

const dynamoClient = new DynamoDBClient({
  region: REGION,
});

const marshallOptions = {
  convertEmptyValues: false,
  removeUndefinedValues: true,
  convertClassInstanceToMap: true,
};

const unmarshallOptions = {
  wrapNumbers: false,
};

const translateConfig = { marshallOptions, unmarshallOptions };

const documentClient = DynamoDBDocumentClient.from(dynamoClient, translateConfig);

module.exports = {
  dynamoClient,
  documentClient,
};

