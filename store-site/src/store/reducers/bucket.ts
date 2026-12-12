import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface BucketState {
  items: Map<number, number>; // item_id -> items count
}

const initialBucket: BucketState = {
  items: new Map<number, number>(),
};

export const bucketSlice = createSlice({
  name: "bucket",
  initialState: initialBucket,
  reducers: {
    addItem: (
      state,
      action: { type: string; payload: { item_id: number } },
    ) => {
      const oldValue = state.items.get(action.payload.item_id);
      if (oldValue == undefined) {
        state.items.set(action.payload.item_id, 1);
        return;
      }
      state.items.set(action.payload.item_id, 1 + oldValue);
    },
    removeOneItem: (
      state,
      action: { type: string; payload: { item_id: number } },
    ) => {
      const oldValue = state.items.get(action.payload.item_id);
      if (oldValue == undefined) {
        return;
      }

      state.items.set(action.payload.item_id, oldValue - 1);

      if (oldValue == 0) {
        state.items.delete(action.payload.item_id);
      }
    },
    removeItem: (
      state,
      action: { type: string; payload: { item_id: number } },
    ) => {
      state.items.delete(action.payload.item_id);
    },
  },
});

export const { addItem, removeOneItem, removeItem } = bucketSlice.actions;

export const selectAllItems = (state: RootState) => state.bucketReducer.items;
export const selectItem = (state: RootState, item_id: number) =>
  state.bucketReducer.items.get(item_id);

export default bucketSlice.reducer;
