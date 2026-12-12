import { Item } from "@/data/Item";
import items from "@/data/items_db.json";

export const GetItemById: (item_id: number) => Item | undefined = (
  item_id: number,
) => {
  const item = (items as Item[]).find((item: Item) => item.id == item_id);
  return item;
};

export const GetAllItems = () => items as Item[];
