import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

interface BucketState {
  items: Record<number, number>; // item_id -> items count
}

const initialBucket: BucketState = {
  items: {},
};

export const bucketSlice = createSlice({
  name: "bucket",
  initialState: initialBucket,
  reducers: {
    addItem: (state, action: { type: string; payload: number }) => {
      const oldValue = state.items[action.payload];
      if (oldValue == undefined) {
        state.items[action.payload] = 1;
        return;
      }
      state.items[action.payload] = 1 + oldValue;
    },
    removeOneItem: (state, action: { type: string; payload: number }) => {
      const oldValue = state.items[action.payload];
      if (oldValue == undefined) {
        return;
      }

      state.items[action.payload] = oldValue - 1;

      if (oldValue == 0) {
        delete state.items[action.payload];
      }
    },
    removeItem: (state, action: { type: string; payload: number }) => {
      delete state.items[action.payload];
    },
    clearBucket: (state) => {
      state.items = {};
    },
    hydrateBucket: (_, action: PayloadAction<BucketState>) => {
      return action.payload;
    },
  },
});

export const {
  addItem,
  removeOneItem,
  removeItem,
  clearBucket,
  hydrateBucket,
} = bucketSlice.actions;

export const selectAllItems = (state: RootState) => state.bucketReducer.items;
export const selectItem = (state: RootState, item_id: number) =>
  state.bucketReducer.items[item_id];

export default bucketSlice.reducer;
