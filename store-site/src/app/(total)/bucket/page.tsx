"use client";

import BucketPlane from "@/components/BucketPlane";
import { Item } from "@/data/Item";
import { GetItemById } from "@/logic/items";
import { useAppSelector } from "@/store/hooks";
import { selectAllItems } from "@/store/reducers/bucket";
import { useEffect, useState } from "react";

const BucketPage = () => {
  const items_amount = useAppSelector(selectAllItems);
  const item_ids = Object.keys(items_amount).map((value) => Number(value));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemsData: Item[] = item_ids
    .map((id) => GetItemById(id))
    .filter((value) => value != undefined);

  const counted_items: Item[] = [];
  for (let i = 0; i < itemsData.length; ++i) {
    const item_amount = items_amount[itemsData[i].id];
    for (let _ = 0; _ < item_amount; ++_) {
      counted_items.push(itemsData[i]);
    }
  }

  if (counted_items.length == 0 || !mounted) {
    return (
      <div className="w-full bg-white rounded-xl p-50 my-10">
        У вас пока пустая корзина :)
      </div>
    );
  }

  return <BucketPlane itemsData={counted_items} />;
};

export default BucketPage;
