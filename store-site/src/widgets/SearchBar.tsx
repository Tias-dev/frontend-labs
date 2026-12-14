"use client";
import { Item } from "@/data/Item";
import { GetAllItems } from "@/logic/items";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useState } from "react";

const SearchBar = () => {
  const all_items = GetAllItems();
  const [items, setItems] = useState([] as Item[]);
  const [criteria, setCriteria] = useState("name");
  const selector = (item: Item) =>
    criteria == "name" ? item.name : item.producter;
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

  const item_elements = Array.from(
    new Map(items.map((item) => [selector(item), item])),
  )
    .values()
    .map((value, index) => (
      <li key={index} className="my-2 bg-gray-300 rounded-xl p-2">
        <a href={value[1].item_url}>{selector(value[1])}</a>
      </li>
    ));
  return (
    <div className="flex items-center w-[60%] justify-center">
      <div className="relative">
        <input
          className="bg-white border me-3 p-2 h-[20] rounded-md ms-1 text-xl"
          type="text"
          placeholder="Поисковичок"
          onChange={onChange}
        />
        {items.length > 0 && (
          <ul className="absolute z-10 bg-gray-500 w-full px-3 rounded-xl">
            {item_elements}
          </ul>
        )}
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
          <option value="producter">Автор</option>
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
