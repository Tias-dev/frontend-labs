export interface Item {
  id: number;
  name: string;
  price: number;
  tax: number;
  rate: number;
  theme: string;
  producter: string;
  year: number;
  stored_amount: number;
  item_url: string;
  icon_url: string | undefined;
}
