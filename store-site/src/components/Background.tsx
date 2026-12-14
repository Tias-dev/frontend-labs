"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";

const Background = () => {
  const path = usePathname();
  const imgs = [
    <div
      key={0}
      className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <Image
        width={0}
        height={0}
        style={{ width: "auto", height: "auto" }}
        src="/bg6.png"
        alt=""
        className="absolute right-0 top-0"
      />
    </div>,
    <div
      key={1}
      className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <Image
        width={0}
        height={0}
        style={{ width: "auto", height: "auto" }}
        src="/bg5.png"
        alt=""
        className="absolute left-0 bottom-0"
      />
    </div>,
    <div
      key={2}
      className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
    >
      <Image
        width={0}
        height={0}
        style={{ width: "auto", height: "auto" }}
        src="/bg1.png"
        alt=""
        className="absolute bottom-0 right-0"
      />
    </div>,
  ];

  if (path == "/") {
    imgs.push(
      <div
        key={imgs.length}
        className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        <Image
          width={0}
          height={0}
          style={{ width: "auto", height: "auto" }}
          src="/bg2.png"
          alt=""
          className="absolute right-0 top-100"
        />
      </div>,
    );
    imgs.push(
      <div
        key={imgs.length}
        className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        <Image
          width={0}
          height={0}
          style={{ width: "auto", height: "auto" }}
          src="/bg4.png"
          alt=""
          className="absolute left-0 top-100"
        />
      </div>,
    );
  } else {
    imgs.push(
      <div
        key={imgs.length}
        className="absolute inset-0 -z-10 pointer-events-none overflow-hidden"
      >
        <Image
          width={0}
          height={0}
          style={{ width: "auto", height: "auto" }}
          src="/bg7.png"
          alt=""
          className="absolute left-0 top-220"
        />
      </div>,
    );
  }
  return <div className="w-full h-full">{imgs}</div>;
};

export default Background;
