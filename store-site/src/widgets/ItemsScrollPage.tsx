"use client";
import React, { use } from "react";
import ItemDemo, { ItemDemoProps } from "./ItemDemo";
import { useRouter } from "next/navigation";
import { Item } from "@/data/Item";
import { useAppDispatch } from "@/store/hooks";
import { removeItem } from "@/store/reducers/bucket";

export type ItemBatchProps = {
  items: ItemDemoProps[];
};

const ItemBatch = ({ items }: ItemBatchProps, itemHeight = 128) => {
  const itemWidgets = items.map((item: ItemDemoProps, i: number) => {
    const totalProps: ItemDemoProps = {
      ...item,
      height: itemHeight,
      addToCartButton: true,
    };

    return <ItemDemo key={i} {...totalProps} />;
  });

  return <div className="p-5 grid grid-cols-3 gap-5">{itemWidgets}</div>;
};

export const ItemBatchFromItemData = ({ itemsData }: { itemsData: Item[] }) => {
  const items = itemsData;
  const itemsDemoProps = items.map((item: Item) => ({
    name: item.name,
    price: item.price,
    photoUrl: item.icon_url,
    itemUrl: "/item/" + item.id,
  }));

  return <ItemBatch items={itemsDemoProps} />;
};

export const RemovableItemBatch = (
  { items }: ItemBatchProps,
  itemHeight = 128,
) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const itemWidgets = items.map((item: ItemDemoProps, i: number) => {
    const onDeleteClick: React.ComponentProps<"button">["onClick"] = async (
      _,
    ) => {
      const item_id = Number(item.itemUrl.split("/")[2]);
      dispatch(removeItem({ item_id: item_id }));
      router.refresh();
    };
    const totalProps = {
      ...item,
      height: itemHeight,
      addToCartButton: false,
    };

    return (
      <div key={i} className="px-10">
        <ItemDemo {...totalProps} />
        <div className="flex justify-cetner w-full">
          <button
            onClick={onDeleteClick}
            className="bg-black px-5 mx-auto text-white active:bg-gray-800 rounded-xl"
          >
            Удалить
          </button>
        </div>
      </div>
    );
  });

  return (
    <div className="p-5 gap-5 grid grid-cols-3 rounded-xl">{itemWidgets}</div>
  );
};

export default ItemBatch;
