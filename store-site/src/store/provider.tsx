"use client";
import React, { useRef } from "react";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "./store";

const StoreProvider = ({ children }: { children: React.ReactElement }) => {
  const ref = useRef<AppStore>(undefined);
  if (!ref.current) {
    ref.current = makeStore();
  }

  return <Provider store={ref.current}>{children}</Provider>;
};

export default StoreProvider;
