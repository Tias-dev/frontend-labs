"use client";
import React from "react";
interface ButtonProps {
  text: string;
  styles: string;
  onClick: React.ComponentProps<"button">["onClick"];
}

const Button = ({ text, styles, onClick }: ButtonProps) => {
  return (
    <button className={styles} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
