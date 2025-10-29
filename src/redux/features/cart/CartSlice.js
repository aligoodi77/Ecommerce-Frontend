import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  selectItem: 0,
  totalPrice: 0,
  tax: 0,
  taxRate: 0.05,
  grandTotal: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const itemId = action.payload._id || action.payload.id;

      const existingItem = state.products.find(
        (product) => product._id === itemId || product.id === itemId
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.products.push({ ...action.payload, quantity: 1 });
      }

      updateTotals(state);
    },

    updateQuantity: (state, action) => {
      const itemId = action.payload.id;
      const product = state.products.find(
        (p) => p._id === itemId || p.id === itemId
      );

      if (product) {
        if (action.payload.type === "increment") {
          product.quantity += 1;
        } else if (
          action.payload.type === "decrement" &&
          product.quantity > 1
        ) {
          product.quantity -= 1;
        }
      }

      updateTotals(state);
    },

    removeFromCart: (state, action) => {
      const itemId = action.payload;
      state.products = state.products.filter(
        (product) => product._id !== itemId && product.id !== itemId
      );

      updateTotals(state);
    },
    clearCart: (state) => {
      // khali kardan hameye state ha
      state.products = [];
      state.selectItem = 0;
      state.totalPrice = 0;
      state.tax = 0;
      state.grandTotal = 0;
    },
  },
});

// 🔁 Helper function for all totals
const updateTotals = (state) => {
  state.selectItem = setSelectItems(state);
  state.totalPrice = setTotalPrice(state);
  state.tax = setTax(state);
  state.grandTotal = setGrandTotal(state);
};

// 🔹 Helper calculations
export const setSelectItems = (state) =>
  state.products.reduce((total, product) => total + product.quantity, 0);

export const setTotalPrice = (state) =>
  state.products.reduce(
    (total, product) => total + product.quantity * product.price,
    0
  );

export const setTax = (state) => state.totalPrice * state.taxRate;
export const setGrandTotal = (state) => state.totalPrice + state.tax;

// 🧾 Export actions
export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
