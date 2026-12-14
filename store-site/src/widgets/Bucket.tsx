"use client";
import { useAppSelector } from "@/store/hooks";
import { selectAllItems } from "@/store/reducers/bucket";
import Image from "next/image";
import Link from "next/link";

export const Bucket = () => {
  console.log("Items: ", useAppSelector(selectAllItems));
  const bucketSize = Object.values(useAppSelector(selectAllItems)).reduce(
    (acc, cur) => acc + cur,
    0,
  );
  const href = "/bucket";

  return (
    <div className=" relative p-2 hover:bg-gray-300 active:bg-gray-500 rounded-sm">
      <Link href={href}>
        <div className="w-full flex justify-end absolute bottom-0 right-0">
          {bucketSize > 0 && (
            <div className="bg-blue-500 text-white px-1 rounded-xl">!</div>
          )}
        </div>
        <Image src="/Cart.png" width={32} height={32} alt="Cart" />
      </Link>
    </div>
  );
};
