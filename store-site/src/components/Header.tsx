"use client";
import { Bucket } from "@/widgets/Bucket";
import { History } from "@/widgets/History";
import Logo from "@/widgets/Logo";
import SearchBar from "@/widgets/SearchBar";
import SearchOptions from "@/widgets/SearchOptions";
import { Suspense } from "react";

export const Header = () => {
  return (
    <Suspense>
      <div className="w-[60%] mx-auto">
        <div className="flex justify-center">
          <Logo />
        </div>
        <div className="mx-auto items-center flex flex-col lg:flex-row justify-end gap-3 my-2">
          <SearchBar />
          <SearchOptions />
          <div className="flex flex-row">
            <Bucket />
            <History />
          </div>
        </div>
        <hr />
      </div>
    </Suspense>
  );
};
