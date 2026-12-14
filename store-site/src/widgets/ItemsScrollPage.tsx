"use client";
import React from "react";
import ItemDemo from "./ItemDemo";
import { Item } from "@/data/Item";
import { useAppDispatch } from "@/store/hooks";
import { removeOneItem } from "@/store/reducers/bucket";

export type ItemBatchProps = {
  items: Item[];
};

const ItemBatch = ({ items }: ItemBatchProps) => {
  const itemWidgets = items.map((item: Item, i: number) => (
    <ItemDemo key={i} props={item} />
  ));

  return <div className="p-5 grid grid-cols-3 gap-5">{itemWidgets}</div>;
};

export const RemovableItemBatch = ({ items }: ItemBatchProps) => {
  const dispatch = useAppDispatch();

  const itemWidgets = items.map((item: Item, i: number) => {
    const onDeleteClick: React.ComponentProps<"button">["onClick"] = async (
      _,
    ) => {
      dispatch(removeOneItem(item.id));
    };

    return (
      <div key={i} className="px-10">
        <ItemDemo props={item} />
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
