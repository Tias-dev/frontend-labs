"use client";
import React from "react";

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
    <img className={`scale-${scale_}`} src="/StarOn.png" />
  ) : (
    <img className={`scale-${scale_}`} src="/StarOff.png" />
  );
  const onStarClick: React.ComponentProps<"button">["onClick"] = async (e) => {
    if (onClick !== undefined) {
      onClick();
    }
  };

  return <button onClick={onStarClick}>{star}</button>;
};

export default Star;
