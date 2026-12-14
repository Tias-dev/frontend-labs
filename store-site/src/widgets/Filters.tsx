import { GetAllItems } from "@/logic/items";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";

const Filters = () => {
  const items = GetAllItems();
  const searchParams = useSearchParams();
  // const [producter, setProducter] = useState(searchParams.get("filter-producter") ?? "");
  // const [checkExist, setCheckExist] = useState(false);
  // const [minRate, setMinRate] = useState(0);
  // const [theme, setTheme] = useState("");
  // const [price, setPrice] = useState([0, 0]);

  const router = useRouter();
  const pathname = usePathname();
  const watchers = [searchParams, router, pathname];
  const paramsChanger = (func: (params: URLSearchParams) => void) => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    return () => {
      func(newSearchParams);
      router.push(`${pathname}?${newSearchParams.toString()}`);
    };
  };

  const onProducterChange: React.ComponentProps<"select">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLSelectElement>) =>
        paramsChanger((params) => {
          if (e.target.value.length == 0) {
            params.delete("filter-producter");
          } else {
            params.set("filter-producter", e.target.value);
          }
          console.log(params.get("filter-producter"));
        })(),
      watchers,
    );

  const onYearFromChange: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          const [_, oldEnd] = params.get("filter-producter")?.split("-") ?? "-";
          if (e.target.value.length == 0) {
            if (oldEnd.length == 0) {
              params.delete("filter-year");
            } else {
              params.set("filter-year", `-${oldEnd}`);
            }
          } else {
            params.set("filter-year", `${e.target.value}-${oldEnd}`);
          }
        })(),
      watchers,
    );

  const onYearToChange: React.ComponentProps<"input">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      paramsChanger((params) => {
        const [oldStart, _] = params.get("filter-producter")?.split("-") ?? "-";
        if (e.target.value.length == 0) {
          if (oldStart.length == 0) {
            params.delete("filter-year");
          } else {
            params.set("filter-year", `${oldStart}-`);
          }
        } else {
          params.set("filter-year", `${oldStart}-${e.target.value}`);
        }
      })(),
    watchers,
  );

  const onCheckExistToggle: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          if (e.target.checked) {
            params.set("filter-exist", "true");
          } else {
            params.delete("filter-exist");
          }
        })(),
      watchers,
    );

  const onRateChange: React.ComponentProps<"input">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      paramsChanger((params) => {
        if (Number(e.target.value) <= 0) {
          params.delete("filter-rate");
        } else {
          params.set("filter-rate", e.target.value);
        }
      })(),
    watchers,
  );

  const onThemeChange: React.ComponentProps<"select">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) =>
      paramsChanger((params) => {
        if (e.target.value.length == 0) {
          params.delete("filter-theme");
        } else {
          params.set("filter-theme", e.target.value);
        }
      })(),
    watchers,
  );

  const onPriceFromChange: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          const [_, oldEnd] = params.get("filter-producter")?.split("-") ?? "-";
          if (e.target.value.length == 0) {
            if (oldEnd.length == 0) {
              params.delete("filter-price");
            } else {
              params.set("filter-price", `-${oldEnd}`);
            }
          } else {
            params.set("filter-price", `${e.target.value}-${oldEnd}`);
          }
        })(),
      watchers,
    );

  const onPriceToChange: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          const [oldStart, _] =
            params.get("filter-producter")?.split("-") ?? "-";
          if (e.target.value.length == 0) {
            if (oldStart.length == 0) {
              params.delete("filter-price");
            } else {
              params.set("filter-price", `${oldStart}-`);
            }
          } else {
            params.set("filter-price", `${oldStart}-${e.target.value}`);
          }
        })(),
      watchers,
    );

  const producter_select_elements = Array.from([
    ...new Set(items.map((item) => item.producter)),
    "",
  ]).map((producter, index) => (
    <option key={index} value={producter}>
      {producter}
    </option>
  ));

  const theme_select_elements = Array.from([
    ...new Set(items.map((item) => item.theme)),
    "",
  ]).map((theme, index) => (
    <option key={index} value={theme}>
      {theme}
    </option>
  ));

  return (
    <div className="grid grid-cols-1">
      <div className="flex">
        Производитель:{" "}
        <select defaultValue={""} onChange={(e) => onProducterChange(e)}>
          {producter_select_elements}
        </select>
      </div>
      <div className="flex">
        Год: <input placeholder="От" onChange={(e) => onYearFromChange(e)} />{" "}
        <input placeholder="До" onChange={(e) => onYearToChange(e)} />
      </div>
      <div className="flex">
        Только в наличии:{" "}
        <input type="checkbox" onChange={(e) => onCheckExistToggle(e)} />
      </div>
      <div className="flex">
        Рейтинг: <input type="number" onChange={(e) => onRateChange(e)} />
      </div>
      <div className="flex">
        Тематика:{" "}
        <select defaultValue={""} onChange={(e) => onThemeChange(e)}>
          {theme_select_elements}
        </select>
      </div>
      <div className="flex">
        Цена: <input placeholder="От" onChange={(e) => onPriceFromChange(e)} />{" "}
        <input placeholder="До" onChange={(e) => onPriceToChange(e)} />
      </div>
    </div>
  );
};

export default Filters;
