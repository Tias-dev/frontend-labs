import React from "react";
import Link from "next/link";
import StarBar from "./StarsBar";
import Image from "next/image";
import { addItem } from "@/store/reducers/bucket";
import { useAppDispatch } from "@/store/hooks";
import style from "@/style";
import { titleFont } from "@/style/fonts";
import { Item } from "@/data/Item";

export type ItemDemoWrapper = typeof ItemDemo;

const ItemDemo = ({ props }: { props: Item }) => {
  const { id, name, price, icon_url, item_url } = props;
  console.log("Trying to diplay item demo:", props);
  const dispatch = useAppDispatch();
  const onClick: React.ComponentProps<"button">["onClick"] = async () => {
    dispatch(addItem(id));
  };
  return (
    <div className="px-2 py-3 hover:bg-gray-100 active:bg-gray-500 rounded-xl">
      <Link href={item_url} className="m-5">
        {
          <Image
            width={0}
            height={0}
            src={
              (icon_url !== undefined && icon_url) || "/lego_placeholder.png"
            }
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
        <button onClick={onClick}>
          <Image
            width={72}
            height={72}
            src="/add cart.png"
            className="size-12"
            alt="add to cart"
          />
        </button>
      </div>
    </div>
  );
};

export default ItemDemo;
