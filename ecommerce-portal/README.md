# TechBazaar – Hardware Marketplace

Full-stack e-commerce platform for computer hardware and accessories. Built with React (Vite) on the frontend and an Express API that persists data to AWS DynamoDB.

- **Vendors** can register/login, add products with tags and images, and view revenue + order insights.
- **Customers** can create accounts with address/phone info, browse the catalogue, filter by tags, and maintain a cart.
- **Admins** can log in, review vendor lists, remove or blacklist products, and blacklist users.
- **DynamoDB integration** is handled by the Node API via AWS SDK v3 with JWT-secured endpoints.

## Project Structure

```
ecommerce-portal/
├── src/                # React client
├── server/             # Express API for DynamoDB access
├── public/
└── package.json
```

## Prerequisites

- Node.js 18+
- AWS credentials with DynamoDB access (IAM user or role)
- Provisioned DynamoDB tables listed below

## Environment Variables

### Frontend (`.env` in project root)

```
VITE_API_BASE_URL=http://localhost:4000/api
```

### Backend (`server/.env` – see `server/CONFIGURATION.md`)

```
PORT=4000
AWS_REGION=us-east-1
DYNAMODB_VENDORS_TABLE=VendorsTable
DYNAMODB_USERS_TABLE=UsersTable
DYNAMODB_PRODUCTS_TABLE=ProductsTable
DYNAMODB_ORDERS_TABLE=OrdersTable
JWT_SECRET=your-jwt-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD_HASH=$2a$10$... # bcrypt hash
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

> ⚠️ Never commit `.env` files. For production, prefer Cognito or another managed auth provider.

### DynamoDB Table Notes

- `VendorsTable` (`vendorId` PK) with GSI on `email`
- `UsersTable` (`userId` PK) with GSI on `email`
- `ProductsTable` (`productId` PK) with GSI on `vendorId`
- `OrdersTable` (`orderId` PK) with GSI on `vendorId`

## Installation

```bash
# install dependencies
npm install
npm --prefix server install
```

## Running Locally

```bash
# start the API (from project root)
npm run server:dev

# start the React client (new terminal)
npm run dev
```

Visit `http://localhost:5173` and ensure the API is reachable at `http://localhost:4000/api`.

## Usage Walkthrough

1. Register or seed a vendor, then add products in the vendor dashboard.
2. Register/login as a user, browse `/shop`, and add items to the cart.
3. Login as the admin to moderate vendors/products via `/admin/dashboard`.

## Future Enhancements

- Integrate AWS Cognito or Amplify for secure authentication & multi-factor support.
- Build an order checkout pipeline and payment processing.
- Expand insights with richer visualizations (e.g., Recharts) once order data is populated.
- Author Infrastructure as Code (CDK/Terraform) for table creation and deployment.
