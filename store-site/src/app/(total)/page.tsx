"use client";
import { Item } from "@/data/Item";
import { GetAllItems } from "@/logic/items";
import ItemBatch from "@/widgets/ItemsScrollPage";
import Image from "next/image";
import { Suspense } from "react";

export default function Home() {
  const items: Item[] = GetAllItems();
  return (
    <div className="items-center justify-items-center py-10">
      <Image
        width={1920}
        height={156}
        alt="Brands"
        src="/Brands.png"
        className="my-5 w-full"
      />
      <div className="mb-30">
        <Suspense>
          <ItemBatch items={items} />
        </Suspense>
      </div>
    </div>
  );
}
