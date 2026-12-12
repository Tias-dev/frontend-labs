"use client";
import { Item } from "@/data/Item";
import { GetAllItems } from "@/logic/items";
import { ItemBatchFromItemData } from "@/widgets/ItemsScrollPage";

export default function Home() {
  const itemsData: Item[] = GetAllItems();
  return (
    <div className="items-center justify-items-center py-10">
      <img src="/Brands.png" className="my-5 w-full" />
      <div className="mb-30">
        <ItemBatchFromItemData itemsData={itemsData} />
      </div>
    </div>
  );
}
