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





