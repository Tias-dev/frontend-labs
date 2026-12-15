import { Item } from "@/data/Item";
import { ReadonlyURLSearchParams } from "next/navigation";
import { GetScoreByQuery } from "./items";

export type Comparer = (lhs: Item, rhs: Item) => boolean;

export const ParseSortParams: (
  params: ReadonlyURLSearchParams,
) => Comparer[] = (params: ReadonlyURLSearchParams) => {
  const sorters: Comparer[] = [];
  params.forEach((value, key) => {
    let comparer: Comparer | null = null;
    if (key == "sorter-name") {
      comparer = (lhs, rhs) =>
        GetScoreByQuery(lhs.name, value.toLowerCase()) >
        GetScoreByQuery(rhs.name, value.toLowerCase());
    }
    if (key == "sorter-producter") {
      comparer = (lhs, rhs) =>
        GetScoreByQuery(lhs.producter, value.toLowerCase()) >
        GetScoreByQuery(rhs.producter, value.toLowerCase());
    }
    if (key == "sorter-year") {
      comparer = (lhs, rhs) => lhs.year <= rhs.year;
    }
    if (key == "sorter-rate") {
      comparer = (lhs, rhs) => lhs.rate <= rhs.rate;
    }
    if (key == "sorter-price") {
      comparer = (lhs, rhs) => lhs.price <= rhs.price;
    }
    if (comparer == null) {
      return;
    }
    if (value == "inversed") {
      sorters.push((lhs, rhs) => !comparer(lhs, rhs));
    } else {
      sorters.push((lhs, rhs) => comparer(lhs, rhs));
    }
  });
  return sorters;
};

export const ApplySorters = (items: Item[], sorters: Comparer[]) =>
  sorters.length == 0
    ? items
    : items.sort((lhs, rhs) =>
        sorters.reduce(
          (cmp_acc, comparer) => cmp_acc || comparer(lhs, rhs),
          false,
        )
          ? -1
          : 1,
      );
