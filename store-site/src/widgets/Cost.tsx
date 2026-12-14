import { Item } from "@/data/Item";

const Cost = ({ item }: { item: Item }) => {
  if (item.stored_amount == 0) {
    return "Нет в наличии";
  }
  const values = [];
  const amount = item.price;
  const negative = amount < 0;
  let current_amount = negative ? -amount : amount;
  if (item.tax > 0) {
    current_amount = current_amount * (1 - item.tax);
  }
  const part = current_amount - Math.trunc(current_amount);
  current_amount = Math.trunc(current_amount);

  while (current_amount > 0) {
    const mod_value = current_amount % 1000;
    current_amount = Math.floor(current_amount / 1000);
    if (current_amount > 0 || mod_value > 0) {
      values.push(mod_value);
    }
  }

  const pretty_number =
    values
      .reverse()
      .map((value) => String(value))
      .map((value, index) =>
        index == 0 ? value : "0".repeat(3 - value.length) + value,
      )
      .reduce((acc, cur) => `${acc}${acc.length == 0 ? "" : " "}${cur}`, "") +
    (part == 0 ? "" : `.${Math.trunc(part * 100)}`);

  return (
    <span>
      {negative ? "-" : ""}
      {pretty_number == "" ? "0" : pretty_number} ₽
    </span>
  );
};

export default Cost;
