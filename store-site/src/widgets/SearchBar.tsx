"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useState } from "react";

const SearchBar = () => {
  const [criteria, setCriteria] = useState("name");
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const onChange: React.ComponentProps<"input">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      const value = e.target.value;
      if (criteria == "name") {
        if (value.length == 0) {
          newSearchParams.delete("filter-name");
          newSearchParams.delete("sorter-name");
        } else {
          newSearchParams.set("filter-name", value);
          newSearchParams.set("sorter-name", value);
        }
      }
      if (criteria == "producter") {
        if (value.length == 0) {
          newSearchParams.delete("filter-producter");
          newSearchParams.delete("sorter-producter");
        } else {
          newSearchParams.set("filter-producter", value);
          newSearchParams.set("sorter-producter", value);
        }
      }
      router.replace(`${pathname}?${newSearchParams.toString()}`, {
        scroll: false,
      });
    },
    [router, pathname, searchParams, criteria],
  );

  return (
    <div className="flex items-center w-[60%] justify-center">
      <div className="relative">
        <input
          className="bg-white border me-3 p-2 h-[20] rounded-md ms-1 text-xl"
          type="text"
          placeholder="Поисковичок"
          onChange={onChange}
        />
      </div>
      <div>
        Поиск по:{" "}
        <select
          onChange={(e) => {
            setCriteria(e.target.value);
            console.log("Criteria changed to:", e.target.value);
          }}
        >
          <option value="name">Название</option>
          <option value="producter">Производитель</option>
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
