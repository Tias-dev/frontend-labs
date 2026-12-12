"use client";
import Button from "@/widgets/Button";
import { ItemDemoProps } from "@/widgets/ItemDemo";
import { RemovableItemBatch } from "@/widgets/ItemsScrollPage";
import React from "react";

const BucketPlane = ({ itemsData }: { itemsData: ItemDemoProps[] }) => {
  const orderPrice = itemsData.reduce((acc, item) => acc + item.price, 0);

  const onBuyClick: React.ComponentProps<"button">["onClick"] = async (_) => {
    alert(
      `С карты вашей мамы было успешно списано ${orderPrice} $ на покупку странных штук`,
    );
  };

  return (
    <div className="w-full p-10 my-10">
      <div className="p-10 flex justify-center">
        <div>
          <p>Стоимость заказа: {orderPrice} $</p>
          <div className="flex justify-center">
            <Button
              text={"Оформить заказ"}
              styles={"bg-blue-500 rounded-xl p-5"}
              onClick={onBuyClick}
            />
          </div>
        </div>
      </div>
      <div>
        <RemovableItemBatch items={itemsData} />
      </div>
    </div>
  );
};

export default BucketPlane;
