import { Item } from "@/data/Item";
import items from "@/data/items_db.json";

export const GetItemById: (item_id: number) => Item | undefined = (
  item_id: number,
) => {
  const item = items.find((item) => item.id == item_id);
  if (item == undefined) {
    return undefined;
  }
  console.log("GetItemById:", item);
  const result: Item = {
    id: item.id,
    name: item.name,
    price: item.price,
    icon_url: item.icon_url,
    item_url: `/item/${item.id}`,
  };
  return result;
};

export const GetAllItems = () =>
  items.map((item) => GetItemById(item.id)) as Item[];
