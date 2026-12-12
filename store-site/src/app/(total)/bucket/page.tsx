"use client";

import { GetItemById } from "@/logic/items";
import { useAppSelector } from "@/store/hooks";
import { selectAllItems } from "@/store/reducers/bucket";

const BucketPage = async () => {
  const items_amount = useAppSelector(selectAllItems);
  const item_ids = Object.keys(items_amount).map((value) => Number(value));
  const itemsData = item_ids
    .map((id) => GetItemById(id))
    .filter((value) => value != undefined);
  if (itemsData.length == 0) {
    return (
      <div className="w-full bg-white rounded-xl p-50 my-10">
        У вас пока пустая корзина :)
      </div>
    );
  }

  return <BucketPlane itemsData={itemsData} />;
};

export default BucketPage;
