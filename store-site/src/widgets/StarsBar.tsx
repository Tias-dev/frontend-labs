"use client";
import { useState } from "react";
import Star from "./Star";

const StarBar = ({
  maxStars,
  initValue,
}: {
  maxStars: number;
  initValue: number;
  isConst: boolean;
}) => {
  const stars = [];
  for (let i = 0; i < maxStars; ++i) {
    const starState = i < initValue;
    stars.push(<Star key={i} initValue={starState} />);
  }
  console.log("Stars updated");

  return <div className="flex">{stars}</div>;
};

export default StarBar;
