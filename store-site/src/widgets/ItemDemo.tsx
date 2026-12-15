import React from "react";
import Link from "next/link";
import StarBar from "./StarsBar";
import Image from "next/image";
import { addItem } from "@/store/reducers/bucket";
import { useAppDispatch } from "@/store/hooks";
import style from "@/style";
import { titleFont } from "@/style/fonts";
import { Item } from "@/data/Item";
import Cost from "./Cost";

export type ItemDemoWrapper = typeof ItemDemo;

const ItemDemo = ({ props }: { props: Item }) => {
  const dispatch = useAppDispatch();
  const onClick: React.ComponentProps<"button">["onClick"] = async () => {
    dispatch(addItem(props.id));
  };
  return (
    <div className="relative px-2 py-3 bg-gray-300 hover:bg-gray-100 active:bg-gray-500 rounded-xl">
      {props.tax != 0 && (
        <div className="absolute top-0 right-0 bg-red-500 text-yellow-300">
          {Math.trunc(props.tax * 100)} % OFF
        </div>
      )}
      <Link href={props.item_url} className="m-5">
        {
          <Image
            width={0}
            height={0}
            src={
              (props.icon_url !== undefined && props.icon_url) ||
              "/lego_placeholder.png"
            }
            alt={props.name}
            className="mx-auto size-54"
          />
        }
      </Link>
      <p style={style.croppedText} className="truncate my-2">
        {props.name}
      </p>
      <div className="flex justify-between w-full">
        <div>
          <p className={`my-2 ${titleFont.className} font-xl text-[#090D16]`}>
            <span
              style={style.shadowedText}
              className={
                props.stored_amount == 0 ? "text-gray-500 line-through" : ""
              }
            >
              <Cost item={props} />
            </span>
            {props.stored_amount == 0 && <p>Нет в наличии</p>}
          </p>
          <div className="flex gap-2">
            <StarBar maxStars={5} initValue={props.rate} isConst={true} />·
            <p style={style.shadowedText} className="text-blue-300">
              Склад: {props.stored_amount}
            </p>
          </div>
        </div>
        {props.stored_amount > 0 && (
          <button onClick={onClick}>
            <Image
              width={72}
              height={72}
              src="/add cart.png"
              className="size-12"
              alt="add to cart"
            />
          </button>
        )}
      </div>
    </div>
  );
};

export default ItemDemo;
