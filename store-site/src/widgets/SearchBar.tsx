"use client";
import React from "react";

const SearchBar = () => {
  const onClick: React.ComponentProps<"button">["onClick"] = async (e) =>
    alert("Search not implemented");
  return (
    <div className="flex items-center w-[80%] justify-end ">
      <input
        className="bg-white me-3 p-2 h-[20] rounded-md ms-1 text-xl"
        type="text"
        placeholder="Поисковичок"
      />
      <button onClick={onClick} className="p-2 hover:bg-gray-300 rounded-sm">
        <img src="/Search.png" width={32} />
      </button>
    </div>
  );
};

export default SearchBar;
