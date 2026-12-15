import { Item } from "@/data/Item";
import { ReadonlyURLSearchParams } from "next/navigation";
import { ScoreItemsByTextLabel } from "./items";

export type Filter = (item: Item) => boolean;

export const ParseFilterParams: (
  params: ReadonlyURLSearchParams,
) => Filter[] = (params: ReadonlyURLSearchParams) => {
  const filters: Filter[] = [];
  params.forEach((value, key) => {
    if (key == "filter-name") {
      filters.push(
        (item) =>
          ScoreItemsByTextLabel([item], value, (item) => item.name).length > 0,
      );
    }
    if (key == "filter-producter") {
      filters.push(
        (item) =>
          ScoreItemsByTextLabel([item], value, (item) => item.producter)
            .length > 0,
      );
    }
    if (key == "filter-year") {
      const [year_from, year_to] = value
        .split("-")
        .map((value) => (value == "" ? -1 : Number(value)));
      filters.push(
        (item) =>
          item.year >= year_from && (item.year <= year_to || year_to < 0),
      );
    }
    if (key == "filter-exist") {
      filters.push((item) => item.stored_amount > 0);
    }
    if (key == "filter-rate") {
      filters.push((item) => item.rate >= Number(value));
    }
    if (key == "filter-theme") {
      filters.push((item) => item.theme == value);
    }
    if (key == "filter-price") {
      const [price_from, price_to] = value
        .split("-")
        .map((value) => (value == "" ? -1 : Number(value)));
      filters.push((item) => {
        const price = item.tax > 0 ? (1 - item.tax) * item.price : item.price;
        return (
          item.stored_amount > 0 &&
          price >= price_from &&
          (price <= price_to || price_to < 0)
        );
      });
    }
  });
  return filters;
};

export const ApplyFilters = (items: Item[], filters: Filter[]) =>
  filters.length == 0
    ? items
    : filters.reduce((items, filter) => items.filter(filter), items);
