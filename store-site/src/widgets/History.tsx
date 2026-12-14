"use client";
import Image from "next/image";
import Link from "next/link";

export const History = () => {
  const href = "/history";
  return (
    <div className="relative p-2 hover:bg-gray-300 active:bg-gray-500 rounded-sm">
      <Link href={href}>
        <Image
          src="/history.svg"
          width={32}
          height={32}
          alt="history"
          className="light:invert light:opacity-50"
        />
      </Link>
    </div>
  );
};
