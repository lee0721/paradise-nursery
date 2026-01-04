// Redux Toolkit-style slice for cart state
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // {id, name, price, img, quantity}
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const target = state.items.find((i) => i.id === id);
      if (target) {
        target.quantity = Math.max(0, quantity);
        if (target.quantity === 0) {
          state.items = state.items.filter((i) => i.id !== id);
        }
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export const selectItems = (state) => state.cart.items;
export const selectCount = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotal = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity * i.price, 0);

export default cartSlice.reducer;
