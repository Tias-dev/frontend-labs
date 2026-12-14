"use client";
import { Suspense, useEffect } from "react";
import { Header } from "./Header";
import Background from "./Background";
import Footer from "./Footer";
import { useAppDispatch, useAppStore } from "@/store/hooks";
import { hydrateBucket } from "@/store/reducers/bucket";
import { hydrateOrders } from "@/store/reducers/ordersHistory";

const Body = ({ children }: { children: React.ReactNode }) => {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  useEffect(() => {
    const savedBucket = localStorage.getItem("bucket");
    const savedHistory = localStorage.getItem("history");
    if (savedBucket) {
      dispatch(hydrateBucket(JSON.parse(savedBucket)));
    }
    if (savedHistory) {
      dispatch(hydrateOrders(JSON.parse(savedHistory)));
    }

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      localStorage.setItem("bucket", JSON.stringify(state.bucketReducer));
      localStorage.setItem("history", JSON.stringify(state.historyReducer));
    });

    return unsubscribe;
  }, [dispatch, store]);

  return (
    <body className="relative min-h-[2000px] flex flex-col">
      <Header />
      {children}
      <Suspense>
        <Background />
      </Suspense>
      <Footer />
    </body>
  );
};

export default Body;
