"use client";
import { useAppDispatch } from "@/store/hooks";
import { addItem } from "@/store/reducers/bucket";
import style from "@/style";
import { plainFont, titleFont } from "@/style/fonts";
import Star from "@/widgets/Star";
import Image from "next/image";
import React from "react";

export type ItemInfoProps = {
  name: string;
  price: number;
  photoUrl?: string;
};

const ItemInfo = ({
  id,
  itemProps,
}: {
  id: number;
  itemProps: ItemInfoProps;
}) => {
  const { name, price, photoUrl } = itemProps;
  const dispatch = useAppDispatch();
  const onClick: React.ComponentProps<"button">["onClick"] = async () => {
    console.log("Adding ", name, " to a cart");
    dispatch(addItem(id));
  };

  return (
    <div className="my-5">
      <div className="flex justify-center gap-5 mb-5">
        <Image
          src={photoUrl === undefined ? "/file.svg" : photoUrl}
          alt={name}
          className="rounded-xl max-w-[300px]"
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
            <p className="text-[48px] font-black">{3}</p>
          </div>
          <p
            style={style.blueStroked}
            className={`${titleFont.className} text-white text-[36pt]`}
          >
            {price}$
          </p>
          <button
            onClick={onClick}
            className="hover:opacity-50 active:opacity-30"
          >
            <Image src="/Add to cart.png" alt="add to cart" />
          </button>
        </div>
      </div>
      <hr className="my-5" />
      <p className={`${titleFont.className} text-[32px] text-bold`}>
        Отзывы <span className="text-gray-300">({0})</span>
      </p>
    </div>
  );
};

export default ItemInfo;
