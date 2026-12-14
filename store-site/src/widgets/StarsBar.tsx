"use client";
import React, { useState } from "react";
import Star from "./Star";

const StarBar = ({
  maxStars,
  initValue,
  setValueOut,
  isConst,
}: {
  maxStars: number;
  initValue: number;
  setValueOut?: React.Dispatch<React.SetStateAction<number>>;
  isConst: boolean;
}) => {
  const [value, setValue] = useState(initValue);
  const stars = [];
  const onClick = (i: number) => () => {
    if (!isConst) {
      const n = value < i + 1 ? i + 1 : i;
      setValue(n);
      if (setValueOut) {
        setValueOut(n);
      }
    }
  };

  for (let i = 0; i < maxStars; ++i) {
    const starState = i < value;
    stars.push(<Star key={i} initValue={starState} onClick={onClick(i)} />);
  }

  return <div className="flex">{stars}</div>;
};

export default StarBar;
