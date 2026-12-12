import { ReactNode } from "react";

const WidthWrap = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full">
      <div className="w-[60%] mx-auto">{children}</div>
    </div>
  );
};

export default WidthWrap;
