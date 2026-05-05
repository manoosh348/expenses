import { createSlice } from "@reduxjs/toolkit";

const expenseSlice = createSlice({
  name: "expense",
  initialState: { list: [] },
  reducers: {
    setExpenses: (state, action) => {
      state.list = action.payload;
    },
    addExpense: (state, action) => {
      state.list.push(action.payload);
    },
    removeExpense: (state, action) => {
      state.list = state.list.filter((e) => e._id !== action.payload);
    },
    updateExpense: (state, action) => {
      const index = state.list.findIndex((e) => e._id === action.payload._id);
      if (index !== -1) state.list[index] = action.payload;
    },
  },
});

export const { setExpenses, addExpense, removeExpense, updateExpense } =
  expenseSlice.actions;

export default expenseSlice.reducer;