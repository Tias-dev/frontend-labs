import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

export interface OrderItem {
  date: string; // TODO: change to normal date format
  items_amount: number;
  total_price: number;
}
interface HistoryState {
  history: OrderItem[];
}

const initialHistory: HistoryState = {
  history: [
    {
      date: "dummy item",
      items_amount: 100,
      total_price: 10000,
    },
    {
      date: "dummy item",
      items_amount: 100,
      total_price: 10000,
    },
    {
      date: "dummy item",
      items_amount: 100,
      total_price: 10000,
    },
  ],
};

export const historySlice = createSlice({
  name: "history",
  initialState: initialHistory,
  reducers: {
    addOrder: (
      state,
      action: { type: string; payload: { order: OrderItem } },
    ) => {
      state.history.push(action.payload.order);
    },
  },
});

export const { addOrder } = historySlice.actions;

export const selectOrders = (state: RootState) => state.historyReducer.history;

export default historySlice.reducer;
