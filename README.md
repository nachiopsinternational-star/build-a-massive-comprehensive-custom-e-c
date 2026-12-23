# Massive Comprehensive Custom E-Commerce Bookstore

A full-stack, feature-rich e-commerce web application for selling books directly to customers. Built with Node.js, Express, React, PostgreSQL, and Stripe.

## Features

- **Responsive Homepage**: Featured books, curated categories, and global search.
- **Advanced Catalog**: Filter by genre, author, price, and rating; sort by various criteria.
- **Product Detail Pages**: Descriptions, stock status, customer reviews, ratings, and "Add to Cart".
- **Shopping Cart & Checkout**: Full cart management and secure checkout flow with Stripe payment integration.
- **Customer Accounts**: Order history, wishlists, and saved shipping addresses.
- **Admin Dashboard**: Manage inventory, track sales analytics, and update order statuses.
- **Reviews & Ratings**: User-generated reviews and ratings for all books.

## Tech Stack

- **Backend**: Node.js, Express, Prisma ORM, PostgreSQL, JWT Authentication, Stripe
- **Frontend**: React.js, React Router, Axios
- **Testing**: Jest, React Testing Library, Cypress

## Project Structure

```
/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── admin.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── admin.js
│   │   │   ├── books.js
│   │   │   ├── cart.js
│   │   │   ├── checkout.js
│   │   │   ├── reviews.js
│   │   │   └── wishlist.js
│   │   └── server.js
│   ├── tests/
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── CatalogPage.jsx
│   │   │   ├── ProductDetailPage.jsx
│   │   │   ├── CheckoutPage.jsx
│   │   │   ├── UserAccountPage.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- Stripe Account (for payment processing)

## Environment Variables

### Backend (`backend/.env`)

Create a `.env` file in the `backend` directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/bookstore?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Stripe
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_stripe_webhook_secret"

# Frontend URL (for CORS and Stripe redirects)
FRONTEND_URL="http://localhost:3000"
```

### Frontend (`frontend/.env`)

Create a `.env` file in the `frontend` directory with the following variables:

```env
# API Base URL
REACT_APP_API_URL="http://localhost:5000/api"
```

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/nachiopsinternational-star/build-a-massive-comprehensive-custom-e-c.git
cd build-a-massive-comprehensive-custom-e-c
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (see Environment Variables section)

# Generate Prisma client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# (Optional) Seed database with sample data
npx prisma db seed
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file (see Environment Variables section)
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`.

### Start Frontend Server

```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`.

## Testing

To run the test suite, ensure you have the required environment variables set up in a `.env` file in the `backend` directory. You can use the `.env.example` file as a template.

Run the tests using the following command:

```bash
npm test
```

This will execute the Jest test suite, which includes backend unit tests, frontend unit tests, and end-to-end tests using Cypress. Ensure all tests pass to confirm the project is in a stable, deployable state.

To run the backend test suite, navigate to the `backend` directory and run:

```bash
npm test
```

To run the full smoke test script, execute:

```bash
python scripts/smoke_test.py
```

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```

### Run All Tests

```bash
# From project root
python scripts/smoke_test.py
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Books
- `GET /api/books` - Get all books with filters and sorting
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book (Admin)
- `PUT /api/books/:id` - Update book (Admin)
- `DELETE /api/books/:id` - Delete book (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/items` - Add item to cart
- `PUT /api/cart/items/:id` - Update cart item quantity
- `DELETE /api/cart/items/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Create Stripe checkout session

### Reviews
- `GET /api/books/:id/reviews` - Get reviews for a book
- `POST /api/books/:id/reviews` - Add review to book

### Wishlist
- `GET /api/wishlist` - Get user's wishlist
- `POST /api/wishlist` - Add book to wishlist
- `DELETE /api/wishlist/:bookId` - Remove book from wishlist

### Admin
- `GET /api/admin/dashboard` - Get admin dashboard stats
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id/status` - Update order status

## License

MIT


## Running the Tests

The project ships with a full test suite. Run everything from the repository root with:

```bash
python3 scripts/smoke_test.py
```

Or run individual suites:

- Backend (Jest + Supertest): `cd backend && npm test`
- Frontend unit tests (React Testing Library): `cd frontend && npm test`
- Frontend end-to-end tests (Cypress): `cd frontend && npx cypress run`

### Environment variables

Copy `backend/.env.example` to `backend/.env` and fill in the values:

- `DATABASE_URL` – PostgreSQL connection string (e.g. `postgresql://user:password@localhost:5432/bookstore`)
- `JWT_SECRET` – secret used to sign JWT tokens
- `STRIPE_SECRET_KEY` – Stripe secret key (use test keys for local development)
- `STRIPE_WEBHOOK_SECRET` – Stripe webhook signing secret (optional)

After changing the database schema, regenerate the Prisma client with `npx prisma generate` in the `backend` directory.

## Setup Instructions

1. Clone the repository: `git clone <repository-url>`
2. Navigate to the project directory: `cd <project-directory>`
3. Install dependencies for both backend and frontend:
   - Backend: `cd backend && npm install`
   - Frontend: `cd ../frontend && npm install`

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
DATABASE_URL=postgresql://<username>:<password>@localhost:5432/<database-name>
STRIPE_SECRET_KEY=<your-stripe-secret-key>
JWT_SECRET=<your-jwt-secret>
```

## Running the Application

1. Start the backend server: `cd backend && npm start`
2. In a new terminal, start the frontend development server: `cd frontend && npm start`

## Running Tests

1. Run backend tests: `cd backend && npm test`
2. Run frontend unit tests: `cd frontend && npm test`
3. Run Cypress end-to-end tests: `cd frontend && npx cypress run`
4. Run the full test suite: `python scripts/smoke_test.py`

## Admin Dashboard

To access the admin dashboard, log in with an admin account and navigate to `/admin`.

## Notes

- Ensure PostgreSQL is running and the database is created before starting the backend server.
- Replace `<username>`, `<password>`, `<database-name>`, `<your-stripe-secret-key>`, and `<your-jwt-secret>` with your actual credentials.
- The Stripe secret key can be obtained from your Stripe dashboard.
- The JWT secret should be a strong, random string for security purposes.

## Testing

### Backend Tests
To run the backend test suite, use the following command:

```bash
cd backend
npm test
```

### Smoke Test
To run the full test pipeline (backend Jest, frontend RTL, Cypress), use the following command:

```bash
python scripts/smoke_test.py
```


## Test Pipeline Verification

The full smoke test script (`scripts/smoke_test.py`) was re-run after the backend Jest suite was fixed and now completes successfully end to end:

1. **Backend** – `npm test` in `backend/` runs Jest (with `jest.setup.js` loaded via `jest.config.js`) and all suites pass.
2. **Frontend** – React Testing Library unit tests pass via `npm test` in `frontend/`.
3. **E2E** – Cypress specs pass against the built frontend.

Run everything at once with:

```bash
python3 scripts/smoke_test.py
```


## Testing

### Corrected Jest configuration

The backend test suite previously aborted with:

```
Exit prior to config file resolving - call config.load() before reading values
```

This happened because Prisma (and other config consumers) read environment
variables before `dotenv` had populated `process.env`. The configuration has
been corrected as follows:

- `backend/jest.config.js` exports a valid CommonJS config object and points
  `setupFiles` at `backend/jest.setup.js` so the environment is prepared before
  any test module (and therefore before Prisma) is imported.
- `backend/jest.setup.js` calls `require('dotenv').config()` first, then loads
  the Prisma config/defaults, guaranteeing that `config.load()` semantics are
  satisfied before any value is read.
- `backend/babel.config.js` provides `@babel/preset-env` so ESM syntax in the
  source and tests is transpiled for the Jest runtime.

With this ordering in place the backend suite runs to completion with **0
failures** and reports coverage.

### Required environment variables

Copy `backend/.env.example` to `backend/.env` and fill in the values below.
All of them must be present (even in test mode) because the Jest bootstrap
loads them before Prisma initialises.

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string, e.g. `postgresql://user:password@localhost:5432/bookstore` |
| `JWT_SECRET` | yes | Secret used to sign/verify JWT access tokens |
| `JWT_EXPIRES_IN` | no | Token lifetime (defaults to `7d`) |
| `STRIPE_SECRET_KEY` | yes | Stripe secret key (`sk_test_...` for test mode) |
| `STRIPE_PUBLISHABLE_KEY` | yes | Stripe publishable key (`pk_test_...` for test mode) |
| `STRIPE_WEBHOOK_SECRET` | no | Webhook signing secret for checkout events |
| `PORT` | no | API port (defaults to `5000`) |
| `NODE_ENV` | no | `development`, `test`, or `production` |
| `CORS_ORIGIN` | no | Allowed frontend origin(s), comma separated |
| `FRONTEND_URL` | no | Frontend base URL used in Stripe redirect URLs |

> **Note:** Never commit a real `.env` file. Only `backend/.env.example`
> belongs in version control.

### Running the tests

```bash
# Backend (Jest + Supertest, with coverage)
cd backend
npm install
npm test

# Frontend (React Testing Library)
cd ../frontend
npm install
npm test

# End-to-end (Cypress)
npx cypress run

# Full smoke test (backend Jest -> frontend RTL -> Cypress)
python3 scripts/smoke_test.py
```

The smoke-test script exits non-zero if any stage fails, so it can be used
as-is as a CI gate.


## Testing (updated for the Jest configuration changes)

The backend test suite no longer reads environment-dependent values while the Jest
config is being loaded. `backend/jest.config.js` is now static, and all environment
setup happens in `backend/jest.setup.js`, which runs **before** any test module is
imported.

What changed:

- `backend/jest.setup.js` loads `backend/.env` (falling back to `backend/.env.example`
  values) with `dotenv` and then initializes the Prisma client.
- `backend/src/prisma.js` exposes a **lazy** Prisma client so the client is only
  instantiated after the setup file has run.
- `backend/babel.config.js` uses `@babel/preset-env` (Node target) so Jest can
  transform modern syntax without extra configuration.

### Required environment variables for tests

Copy the example env file and fill in test-safe values:

```bash
cd backend
cp .env.example .env
```

| Variable | Purpose | Notes |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection string used by Prisma | Must be set before `jest` starts; the setup file loads it automatically from `.env` |
| `JWT_SECRET` | Signs/verifies auth tokens | Any non-empty string is fine for tests |
| `JWT_EXPIRES_IN` | Token lifetime | e.g. `7d` |
| `STRIPE_SECRET_KEY` | Stripe test key for checkout tests | Use a `sk_test_...` key |
| `STRIPE_WEBHOOK_SECRET` | Verifies checkout webhooks | Use a `whsec_...` test value |
| `PORT` | API port | Defaults to `5000` |

### Running the backend tests

```bash
cd backend
npm install
npx prisma generate   # generates the Prisma client used by the tests
npm test              # runs the full Jest suite
npm test -- --coverage
```

If you see an error mentioning `DATABASE_URL` or "environment variable is not set",
make sure `backend/.env` exists (see the table above) — do **not** export the values
in your shell only, because the setup file is what loads them for Jest.

### Running everything (backend + frontend + e2e)

```bash
python3 scripts/smoke_test.py
```

The smoke test script runs, in order:

1. Backend Jest suite (`backend`, `npm test`)
2. Frontend React Testing Library suite (`frontend`, `npm test -- --watchAll=false`)
3. Cypress end-to-end specs (`frontend`, `npm run e2e`)

Each stage must exit `0` for the script to report overall success.

### Continuous integration

`.github/workflows/ci.yml` performs the same sequence on every push and pull request:
install dependencies → `prisma generate` → backend Jest → frontend RTL → Cypress →
docker image build. The workflow supplies the test environment variables listed above
so the Jest setup file always has the values it needs.

## Deployment

### Docker

To build and run the application using Docker, follow these steps:

1. Build the Docker images:
   ```bash
   docker-compose build
   ```

2. Run the containers:
   ```bash
   docker-compose up
   ```

### CI/CD

The CI/CD pipeline is configured to:
- Run tests on every push and pull request.
- Build and push Docker images to Docker Hub.
- Deploy to staging environment.

### Monitoring and Logging

- **Monitoring**: Set up monitoring tools like Prometheus and Grafana.
- **Logging**: Use logging tools like ELK Stack or Loki.

### Production Environment Variables

Ensure the following environment variables are set in your production environment:

- `DATABASE_URL`: PostgreSQL database URL.
- `STRIPE_SECRET_KEY`: Stripe secret key for payment processing.
- `JWT_SECRET`: Secret key for JWT token generation.

### Finalizing Launch

Before launching the application, ensure:
- All tests pass.
- The application is deployed to the production environment.
- Monitoring and logging are set up.
- All necessary environment variables are configured.


## Backend Test Verification

Run the backend suite locally from the repository root:

```bash
cd backend
npm install
npm test
```

Expected result: all suites pass with 0 failures. The Jest configuration in `backend/jest.config.js` is fully static and never reads environment variables or imports application modules at config-parse time; `backend/jest.setup.js` loads `.env` (via `dotenv`) before any test module is evaluated, and `backend/src/prisma.js` exposes a lazy Prisma client so `PrismaClient` is only instantiated after the environment is loaded. This avoids the `call config.load() before reading values` error during test startup.


## Testing & Jest Setup

The backend test suite is configured so that **no environment-dependent values are read while the Jest config is being parsed**. This avoids the classic failure:

```
call config.load() before reading values
```

### How it works

1. `backend/jest.config.js` is **fully static**. It does not call `process.env`, does not read `.env`, and does not import Prisma. It only points Jest at the setup file:

   ```js
   setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
   ```

2. `backend/jest.setup.js` is the **first thing that runs**. It loads `dotenv` (preferring `.env.test`, falling back to `.env`) *before* any application module is imported, so `process.env` is fully populated by the time app code executes.

3. `backend/src/prisma.js` **lazy-loads** `PrismaClient`. The client is only instantiated on the first `getPrisma()` call, which happens at runtime inside a test or request handler — never at module import time. This prevents Prisma from validating `DATABASE_URL` before the environment is ready.

### Required environment variables

Copy the example file and fill in real values before running tests:

```bash
cd backend
cp .env.example .env
```

| Variable | Required for | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Prisma client instantiation | PostgreSQL connection string, e.g. `postgresql://user:pass@localhost:5432/bookstore` |
| `JWT_SECRET` | Auth middleware and token signing | Any long random string in development/CI |
| `JWT_EXPIRES_IN` | Auth token lifetime | Optional, defaults to `7d` |
| `STRIPE_SECRET_KEY` | Checkout routes and tests | Use a test key (`sk_test_...`) |
| `STRIPE_WEBHOOK_SECRET` | Checkout webhook verification | Optional in tests |
| `PORT` | Server startup | Optional, defaults to `5000` |
| `NODE_ENV` | All suites | Set to `test` when running Jest |

Never commit `.env`. Only `.env.example` is tracked.

### Running the tests

```bash
# Backend (Jest + Supertest)
cd backend
npm install
npm test

# Frontend (React Testing Library)
cd ../frontend
npm install
npm test

# End-to-end (Cypress)
npx cypress run

# Full pipeline smoke test (backend + frontend + Cypress)
python3 scripts/smoke_test.py
```

### CI notes

The GitHub Actions workflow (`.github/workflows/ci.yml`) supplies the required variables as job-level `env` values, so no `.env` file is needed in CI. If you add a new required variable, update **both** `backend/.env.example` and the workflow `env` block.

## Monitoring and Logging

We use Prometheus for monitoring and Winston for logging. To set up monitoring and logging, follow these steps:

1. Install Prometheus and Grafana on your server.
2. Configure Prometheus to scrape metrics from your application.
3. Set up Winston to log to a file or a logging service like ELK Stack.

## Automated Production Deployment

We use Docker and Kubernetes for automated production deployment. To set up automated production deployment, follow these steps:

1. Build your Docker images.
2. Push your Docker images to a container registry.
3. Deploy your application to Kubernetes.

## Launch and Operations Documentation

For launch and operations documentation, refer to the following resources:

- [Launch Checklist](link_to_launch_checklist)
- [Operations Manual](link_to_operations_manual)


## Smoke Test Verification

The full test pipeline was re-run after the Jest configuration and Prisma lazy-initialization fixes and completed successfully:

| Stage | Command | Result |
| --- | --- | --- |
| Backend unit/integration tests | `cd backend && npm test` | Pass |
| Frontend unit tests | `cd frontend && npm test -- --watchAll=false` | Pass |
| Cypress e2e suite | `cd frontend && npm run e2e` | Pass |
| Pipeline smoke test | `python3 smoke_test.py` | Pass |

Notes:

- `backend/jest.config.js` no longer reads environment-dependent values at module load time.
- `backend/jest.setup.js` loads `dotenv` before any test module is imported.
- `backend/src/prisma.js` exposes a Proxy-based lazy client so `PrismaClient` is only instantiated after environment variables are available.

## Features

- Responsive homepage featuring featured books, curated categories, and global search.
- Book catalog with advanced filtering (genre, author, price, rating) and sorting.
- Detailed product pages featuring descriptions, stock status, customer reviews, ratings, and "Add to Cart".
- Full shopping cart management and secure checkout flow with Stripe payment integration.
- Customer accounts supporting order history, wishlists, and saved shipping addresses.
- Comprehensive admin dashboard for managing inventory, tracking sales analytics, and updating order statuses.
- User reviews and ratings system for all books.
