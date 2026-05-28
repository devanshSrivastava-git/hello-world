import React, { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.find(i => i.productId === action.payload.productId);
      if (existing) {
        return state.map(i =>
          i.productId === action.payload.productId
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case "REMOVE_ITEM":
      return state.filter(i => i.productId !== action.payload);
    case "UPDATE_QTY":
      return state.map(i =>
        i.productId === action.payload.productId
          ? { ...i, quantity: action.payload.quantity }
          : i
      );
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addItem = (product) =>
    dispatch({ type: "ADD_ITEM", payload: { productId: product.id, name: product.name, price: product.price, image: product.image } });

  const removeItem = (productId) =>
    dispatch({ type: "REMOVE_ITEM", payload: productId });

  const updateQty = (productId, quantity) => {
    if (quantity < 1) return removeItem(productId);
    dispatch({ type: "UPDATE_QTY", payload: { productId, quantity } });
  };

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
