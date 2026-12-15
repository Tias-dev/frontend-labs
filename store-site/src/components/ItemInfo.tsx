"use client";
import { Item } from "@/data/Item";
import { useAppDispatch } from "@/store/hooks";
import { addItem } from "@/store/reducers/bucket";
import style from "@/style";
import { plainFont, titleFont } from "@/style/fonts";
import Cost from "@/widgets/Cost";
import Star from "@/widgets/Star";
import Image from "next/image";
import React from "react";

const ItemInfo = ({ id, itemProps }: { id: number; itemProps: Item }) => {
  const { name, icon_url } = itemProps;
  const dispatch = useAppDispatch();
  const onClick: React.ComponentProps<"button">["onClick"] = async () => {
    dispatch(addItem(id));
  };

  return (
    <div className="my-5">
      <div className="flex flex-col lg:flex-row justify-center gap-5 mb-5">
        <Image
          src={icon_url === undefined ? "/lego_placeholder.png" : icon_url}
          width={0}
          height={0}
          alt={name}
          className="rounded-xl w-auto h-auto"
        />
        <div className="grid grid-cols-1 gap-5">
          <div
            style={style.croppedText}
            className={`${plainFont.className} text-[48px] italic font-black mb-5`}
          >
            {name}
          </div>
          <div className="flex gap-5 items-baseline">
            <Star scale={200} initValue={true} />{" "}
            <p className="text-[48px] font-black">{itemProps.rate}</p>
          </div>
          <p
            style={style.blueStroked}
            className={`text-[36pt] ${titleFont.className} ${itemProps.stored_amount == 0 ? "text-gray-500 line-through" : "text-white "}`}
          >
            <Cost item={itemProps} />
          </p>
          <p className="text-[36pt]">
            {itemProps.stored_amount == 0 && <p>Нет в наличии</p>}
          </p>
          {itemProps.tax != 0 && (
            <p className="text-small color-gray-300">
              Старая цена: {itemProps.price}
            </p>
          )}
          {itemProps.stored_amount > 0 && (
            <button
              onClick={onClick}
              className="hover:opacity-50 active:opacity-30"
            >
              <Image
                width={0}
                height={0}
                className="w-auto h-auto"
                src="/Add to cart.png"
                alt="add to cart"
              />
            </button>
          )}
        </div>
      </div>
      <hr className="my-5" />
      <p className={`${titleFont.className} text-[32px] text-bold`}>
        Производитель:{" "}
        <span className="text-gray-300">({itemProps.producter})</span>
        <br />
        Тематика: <span className="text-gray-300">({itemProps.theme})</span>
        <br />
        Год издания: <span className="text-gray-300">({itemProps.year})</span>
        <br />
        Количество:{" "}
        <span className="text-gray-300">({itemProps.stored_amount})</span>
        <br />
        Артикул: <span className="text-gray-300">({itemProps.id})</span>
      </p>
    </div>
  );
};

export default ItemInfo;
