"use client";
import React, { useState } from "react";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "./store";

const StoreProvider = ({ children }: { children: React.ReactElement }) => {
  const [store] = useState<AppStore>(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
};

export default StoreProvider;
