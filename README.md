# ShopEasy — Simple E-Commerce App

A full-stack e-commerce app with a React frontend and Express backend.

## Project Structure

```
ecommerce/
├── backend/        # Express API (Node.js)
│   ├── server.js
│   └── package.json
└── frontend/       # React App
    ├── src/
    │   ├── api.js
    │   ├── App.js
    │   ├── context/CartContext.js
    │   ├── components/Navbar.js ProductCard.js
    │   └── pages/  HomePage ProductPage CartPage CheckoutPage ConfirmationPage OrdersPage
    └── package.json
```

## Setup & Run

### 1. Start the Backend

```bash
cd backend
npm install
node server.js
# Runs on http://localhost:5000
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

Open http://localhost:3000 in your browser.

## API Endpoints

| Method | URL                    | Description             |
|--------|------------------------|-------------------------|
| GET    | /api/products          | List products (filter & search) |
| GET    | /api/products/:id      | Single product          |
| GET    | /api/categories        | List all categories     |
| POST   | /api/orders            | Place an order          |
| GET    | /api/orders            | List all orders         |
| GET    | /api/orders/:id        | Single order            |

## Features

- Browse products with category filter & search
- Product detail page
- Add to cart / update quantities / remove items
- Checkout form with backend validation
- Order confirmation with order ID
- Orders history page
- Stock management (stock decremented on order)
