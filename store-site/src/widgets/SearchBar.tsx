"use client";
import { Item } from "@/data/Item";
import { GetAllItems } from "@/logic/items";
import { useAppSelector } from "@/store/hooks";
import { selectAllItems } from "@/store/reducers/bucket";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export function searchBestMatch(items: Item[], query: string): Item[] {
  const normalizedQuery = query.trim().toLowerCase();

  // Return all items (or empty array, depending on your UI) if query is empty
  if (!normalizedQuery) return items;

  const getScore = (item: string): number => {
    const normalizedItem = item.toLowerCase();

    if (normalizedItem === normalizedQuery) return 100; // Exact match
    if (normalizedItem.startsWith(normalizedQuery)) return 80; // Starts with query

    const index = normalizedItem.indexOf(normalizedQuery);
    if (index !== -1) {
      // Contains query: earlier appearances score higher
      return Math.max(10, 60 - index);
    }

    return 0; // No match
  };
  return items
    .map((item) => ({ item, score: getScore(item.name) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}

const SearchBar = () => {
  const all_items = GetAllItems();
  const router = useRouter();
  const [items, setItems] = useState([] as Item[]);

  const onClick: React.ComponentProps<"button">["onClick"] = async (_) => {
    if (items.length == 0) {
      alert("Введите что-нибудь в запрос или уберите лишние детали");
      return;
    }
    router.push(items[0].item_url);
  };

  const onChange: React.ComponentProps<"input">["onChange"] = async (e) => {
    if (e.target.value.length > 0) {
      setItems(searchBestMatch(all_items, e.target.value));
    } else {
      setItems([]);
    }
  };

  const item_elements = items.map((item, index) => (
    <li key={index} className="my-2 bg-gray-300 rounded-xl p-2">
      <a href={item.item_url}>{item.name}</a>
    </li>
  ));
  return (
    <div className="flex items-center w-[80%] justify-center ">
      <div className="relative">
        <input
          className="bg-white me-3 p-2 h-[20] rounded-md ms-1 text-xl"
          type="text"
          placeholder="Поисковичок"
          onChange={onChange}
        />
        {items.length > 0 && (
          <ul className="absolute bg-gray-500 w-full px-3 rounded-xl">
            {item_elements}
          </ul>
        )}
      </div>
      <button onClick={onClick} className="p-2 hover:bg-gray-300 rounded-sm">
        <img src="/Search.png" width={32} />
      </button>
    </div>
  );
};

export default SearchBar;
