"use client";
import React from "react";
import Image from "next/image";

const Star = ({
  initValue,
  scale,
  onClick,
}: {
  initValue: boolean;
  scale?: number;
  onClick?: () => void;
}) => {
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
  const onStarClick: React.ComponentProps<"button">["onClick"] = async () => {
    if (onClick !== undefined) {
      onClick();
    }
  };

  return <button onClick={onStarClick}>{star}</button>;
};

export default Star;
