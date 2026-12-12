import React from "react";
import Link from "next/link";
import StarBar from "./StarsBar";
import { addItem } from "@/store/reducers/bucket";
import { AddItemToUserBucket } from "@/logic/bucket";
import { useAppDispatch } from "@/store/hooks";
import style from "@/style";
import { titleFont } from "@/style/fonts";

export type ItemDemoProps = {
  name: string;
  price: number;
  photoUrl?: string;
  itemUrl: string;
  height?: number;
  addToCartButton?: boolean;
};

export type ItemDemoWrapper = typeof ItemDemo;

const ItemDemo = (props: ItemDemoProps) => {
  const { name, price, photoUrl, itemUrl, addToCartButton } = props;
  const dispatch = useAppDispatch();
  const onClick: React.ComponentProps<"button">["onClick"] = async (_) => {
    const id = Number(itemUrl.split("/")[2]);
    dispatch(addItem(id));
    AddItemToUserBucket(id);
  };
  return (
    <div className="px-2 py-3 hover:bg-gray-100 active:bg-gray-500 rounded-xl">
      <Link href={itemUrl} className="m-5">
        {
          <img
            src={(photoUrl !== undefined && photoUrl) || "/file.svg"}
            alt={name}
            className="mx-auto size-54"
          />
        }
      </Link>
      <p style={style.croppedText} className="truncate my-2">
        {name}
      </p>
      <div className="flex justify-between w-full">
        <div>
          <p className={`my-2 ${titleFont.className} font-xl text-[#090D16]`}>
            <span style={style.shadowedText}>{price} $</span>
          </p>
          <div className="flex gap-2">
            <StarBar maxStars={5} initValue={3} isConst={true} />·
            <p style={style.shadowedText} className="text-blue-300">
              {0}
            </p>
          </div>
        </div>
        {addToCartButton && (
          <button onClick={onClick}>
            <img src="/add cart.png" className="size-12" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ItemDemo;
