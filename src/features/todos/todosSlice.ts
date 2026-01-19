import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type Todo = {
  id: string;
  task: string;
  isCompleted: boolean;
};

type TodosState = {
  items: Todo[];
};

const initialState: TodosState = {
  items: [
    { id: "t1", task: "Learn Redux slices", isCompleted: false },
    { id: "t2", task: "Build two-panel page", isCompleted: true },
  ],
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<Todo>) {
        state.items.push(action.payload);
      },
      prepare(task: string) {
        return {
          payload: {
            id: nanoid(),
            task: task.trim(),
            isCompleted: false,
          } satisfies Todo,
        };
      },
    },
    deleteTodo(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.items = state.items.filter((t) => t.id !== id);
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const id = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.isCompleted = !todo.isCompleted;
    },
  },
});

export const { addTodo, deleteTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;
