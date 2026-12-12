"use client";
import { HistoryList } from "@/components/HistoryList";
import { useAppSelector } from "@/store/hooks";
import { selectOrders } from "@/store/reducers/ordersHistory";

export default () => {
  const history = useAppSelector(selectOrders);
  return <HistoryList items={history} />;
};
