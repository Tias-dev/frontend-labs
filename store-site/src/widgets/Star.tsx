"use client";
import Image from "next/image";

const Star = ({ initValue, scale }: { initValue: boolean; scale?: number }) => {
  console.log("Star", initValue);
  const scale_ = scale === undefined ? 100 : scale;
  const state = initValue;
  const star = state ? (
    <Image
      width={24}
      height={24}
      className={`scale-${scale_}`}
      src="/StarOn.png"
      alt="star set"
    />
  ) : (
    <Image
      width={24}
      height={24}
      className={`scale-${scale_}`}
      src="/StarOff.png"
      alt="star unset"
    />
  );

  return <button>{star}</button>;
};

export default Star;
