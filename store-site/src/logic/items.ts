import { Item } from "@/data/Item";
import items from "@/data/items_db.json";

export const GetItemById: (item_id: number) => Item | undefined = (
  item_id: number,
) => {
  const item = items.find((item) => item.id == item_id);
  if (item == undefined) {
    return undefined;
  }
  const result: Item = {
    id: item.id,
    name: item.name,
    price: item.price,
    tax: item.tax === undefined ? 0 : item.tax,
    year: item.year,
    rate: item.rate,
    theme: item.theme === undefined ? "Unknown" : item.theme,
    producter: item.producter === undefined ? "Unknown" : item.producter,
    stored_amount: item.stored_amount === undefined ? 0 : item.stored_amount,
    icon_url: item.icon_url,
    item_url: `/product/${item.id}`,
  };
  return result;
};

export const GetAllItems = () =>
  items.map((item) => GetItemById(item.id)) as Item[];

export const GetScoreByQuery = (value: string, query: string): number => {
  const normalizedItem = value.toLowerCase();

  if (normalizedItem === query) return 100; // Exact match
  if (normalizedItem.startsWith(query)) return 80; // Starts with query

  const index = normalizedItem.indexOf(query);
  if (index !== -1) {
    // Contains query: earlier appearances score higher
    return Math.max(10, 60 - index);
  }

  return 0; // No match
};
export function ScoreItemsByTextLabel(
  items: Item[],
  query: string,
  selector: (item: Item) => string,
): Item[] {
  const normalizedQuery = query.trim().toLowerCase();

  // Return all items (or empty array, depending on your UI) if query is empty
  if (!normalizedQuery) return items;

  return items
    .map((item) => ({
      item,
      score: GetScoreByQuery(selector(item), normalizedQuery),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
