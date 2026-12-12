"use client";
import { OrderItem } from "@/store/reducers/ordersHistory";

export const HistoryList = ({ items }: { items: OrderItem[] }) => {
  const item_elements = items.map((item) => (
    <div className="flex p-5 rounded-xl bg-gray-300 justify-between my-5">
      <p>Дата: {item.date}</p>
      <p>Кол-во предметов: {item.items_amount}</p>
      <p>Стоимость: {item.total_price}</p>
    </div>
  ));
  return <div>{item_elements}</div>;
};
