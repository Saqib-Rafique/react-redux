import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type ShoppingItem = {
  id: string;
  item: string;
  quantity: number;
};

type ShoppingState = {
  items: ShoppingItem[];
};

const initialState: ShoppingState = {
  items: [
    { id: "s1", item: "Milk", quantity: 1 },
    { id: "s2", item: "Eggs", quantity: 12 },
  ],
};

const clampQty = (q: number) => Math.max(0, Number.isFinite(q) ? q : 0);

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    addItem: {
      reducer(state, action: PayloadAction<ShoppingItem>) {
        state.items.push(action.payload);
      },
      prepare(item: string, quantity: number = 1) {
        const cleanedItem = item.trim();
        const cleanedQty = clampQty(Number.isFinite(quantity) ? quantity : 1);

        return {
          payload: {
            id: nanoid(),
            item: cleanedItem,
            quantity: cleanedQty,
          } satisfies ShoppingItem,
        };
      },
    },
    deleteItem(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.items = state.items.filter((s) => s.id !== id);
    },
    incrementQty(state, action: PayloadAction<string>) {
      const id = action.payload;
      const it = state.items.find((s) => s.id === id);
      if (it) it.quantity = clampQty(it.quantity + 1);
    },
    decrementQty(state, action: PayloadAction<string>) {
      const id = action.payload;
      const idx = state.items.findIndex((s) => s.id === id);
      if (idx === -1) return;

      const current = state.items[idx].quantity;
      if (current <= 1) {
        state.items.splice(idx, 1);
        return;
      }

      state.items[idx].quantity = current - 1;
    },
  },
});

export const { addItem, deleteItem, incrementQty, decrementQty } =
  shoppingSlice.actions;

export default shoppingSlice.reducer;
