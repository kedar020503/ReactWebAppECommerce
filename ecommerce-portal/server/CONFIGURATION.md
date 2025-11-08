# Server Configuration

Create a `.env` file in this directory with the following variables:

```
PORT=4000
AWS_REGION=us-east-1
DYNAMODB_VENDORS_TABLE=VendorsTable
DYNAMODB_USERS_TABLE=UsersTable
DYNAMODB_PRODUCTS_TABLE=ProductsTable
DYNAMODB_ORDERS_TABLE=OrdersTable
JWT_SECRET=change-this-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=$2a$10$examplehashchangeme
```

Generate `ADMIN_PASSWORD_HASH` using `bcryptjs` (for example: `node -e "console.log(require('bcryptjs').hashSync('your-password-here', 10))"`).

