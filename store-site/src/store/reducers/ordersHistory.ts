import { createSlice, PayloadAction } from "@reduxjs/toolkit";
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
  history: [],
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
    hydrateOrders: (_, action: PayloadAction<HistoryState>) => {
      return action.payload;
    },
  },
});

export const { addOrder, hydrateOrders } = historySlice.actions;

export const selectOrders = (state: RootState) => state.historyReducer.history;

export default historySlice.reducer;
