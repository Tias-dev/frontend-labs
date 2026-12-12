"use client";
import { configureStore } from "@reduxjs/toolkit";
import { enableMapSet } from "immer";
import rootReducer from "./reducers/rootReducer";

enableMapSet();

export const makeStore = () =>
  configureStore({ reducer: rootReducer, devTools: true });

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
