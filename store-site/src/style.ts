import { CSSProperties } from "react";
import { titleFont } from "./style/fonts";

const style: {
  template: CSSProperties;
  body: CSSProperties;
  croppedText: CSSProperties;
  shadowedText: CSSProperties;
  shadowed: CSSProperties;
  blueStroked: CSSProperties;
  blueTitle: CSSProperties;
} = {
  template: {
    border: "2px solid black",
    width: "100%",
  },
  body: {
    backgroundColor: "#f5f5fa",
    minHeight: "max(100vh, 100%)",
    color: "#000000",
  },
  croppedText: {
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    hyphens: "auto",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  shadowedText: { textShadow: "2px 2px 4px #0095DA" },
  shadowed: { boxShadow: "10px 5px 10px #000000" },
  blueStroked: {
    WebkitTextStroke: "4px #0095DA",
  },
  blueTitle: {
    ...titleFont.style,
    color: "#0095DA",
    fontSize: "24pt",
  },
};

export const classNames = {
  menuItem: "m-2 hover:bg-gray-300 rounded-sm",
};

export default style;
