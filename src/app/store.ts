import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/todos/todosSlice";
import shoppingReducer from "../features/shopping/shoppingSlice";

export const store = configureStore({
  reducer: {
    todos: todosReducer,
    shopping: shoppingReducer,
  },
});

// Inferred types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
