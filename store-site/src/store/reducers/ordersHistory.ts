import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

export interface OrderState {
  items: Map<number, number>; // item_id -> items_amount
}
interface HistoryState {
  history: OrderState[];
}

const initialHistory: HistoryState = {
  history: [],
};

export const historySlice = createSlice({
  name: "history",
  initialState: initialHistory,
  reducers: {
    addOrder: (
      state,
      action: { type: string; payload: { order: OrderState } },
    ) => {
      state.history.push(action.payload.order);
    },
  },
});

export const { addOrder } = historySlice.actions;

export const selectOrders = (state: RootState) => state.history.history;

export default historySlice.reducer;
