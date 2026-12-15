"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useState } from "react";

const SearchBar = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const initial_name_search = searchParams.get("filter-name");
  const initial_producter_search = searchParams.get("filter-producter");
  const initialCriteria =
    initial_name_search != null || initial_producter_search == null
      ? "name"
      : "producter";
  const [criteria, setCriteria] = useState(initialCriteria);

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
    <div className="flex flex-col md:flex-row items-center w-[60%] justify-center">
      <div className="relative">
        <input
          defaultValue={
            criteria == "name"
              ? (initial_name_search ?? "")
              : (initial_producter_search ?? "")
          }
          className="bg-white border me-3 p-2 h-[20] rounded-md ms-1 text-xl"
          type="text"
          placeholder="Поисковичок"
          onChange={onChange}
        />
      </div>
      <div>
        Поиск по:{" "}
        <select
          defaultValue={criteria}
          onChange={(e) => {
            setCriteria(e.target.value);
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
