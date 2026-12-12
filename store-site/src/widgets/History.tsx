"use client";
import Link from "next/link";

export const History = () => {
  const href = "/history";
  return (
    <div className="relative p-2 hover:bg-gray-300 active:bg-gray-500 rounded-sm">
      <Link href={href}>
        <img
          src="/history.svg"
          width={32}
          className="light:invert light:opacity-50"
        />
      </Link>
    </div>
  );
};
