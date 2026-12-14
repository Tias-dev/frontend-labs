"use client";
import { Bucket } from "@/widgets/Bucket";
import { History } from "@/widgets/History";
import Logo from "@/widgets/Logo";
import SearchBar from "@/widgets/SearchBar";
import SearchOptions from "@/widgets/SearchOptions";

export const Header = () => {
  return (
    <div className="w-[60%] mx-auto">
      <div className="flex justify-center">
        <Logo />
      </div>
      <div className="mx-auto items-center flex justify-end gap-3 my-2">
        <SearchBar />
        <SearchOptions />
        <Bucket />
        <History />
      </div>
      <hr />
    </div>
  );
};
