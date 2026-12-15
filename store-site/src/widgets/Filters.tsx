import { GetAllItems } from "@/logic/items";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";

const Filters = () => {
  const items = GetAllItems();
  const searchParams = useSearchParams();

  const router = useRouter();
  const pathname = usePathname();
  const paramsChanger = useCallback(
    (func: (params: URLSearchParams) => void) => {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      return () => {
        func(newSearchParams);
        router.push(`${pathname}?${newSearchParams.toString()}`);
      };
    },
    [searchParams, router, pathname],
  );

  const onProducterChange: React.ComponentProps<"select">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLSelectElement>) =>
        paramsChanger((params) => {
          if (e.target.value.length == 0) {
            params.delete("filter-producter");
          } else {
            params.set("filter-producter", e.target.value);
          }
        })(),
      [paramsChanger],
    );

  const onYearFromChange: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          const oldEnd = (params.get("filter-producter") ?? "-").split("-")[1];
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
      [paramsChanger],
    );

  const onYearToChange: React.ComponentProps<"input">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) =>
      paramsChanger((params) => {
        const oldStart = (params.get("filter-producter") ?? "-").split("-")[0];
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
    [paramsChanger],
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
      [paramsChanger],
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
    [paramsChanger],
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
    [paramsChanger],
  );

  const onPriceFromChange: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          const oldEnd = (params.get("filter-price") ?? "-").split("-")[1];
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
      [paramsChanger],
    );

  const onPriceToChange: React.ComponentProps<"input">["onChange"] =
    useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) =>
        paramsChanger((params) => {
          const oldStart = (params.get("filter-price") ?? "-").split("-")[0];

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
      [paramsChanger],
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
  const init_producter = searchParams.get("filter-producter");
  const init_year = (searchParams.get("filter-year") ?? "-").split("-");
  const init_exists = (searchParams.get("filter-exist") ?? "").length > 0;
  const init_rate = searchParams.get("filter-rate");
  const init_theme = searchParams.get("filter-theme") ?? "";
  const init_price = (searchParams.get("filter-price") ?? "-").split("-");

  return (
    <div className="grid grid-cols-1">
      <div className="grid grid-cols-2 justify-between">
        Производитель:{" "}
        <select
          className="text-center overflow-hidden border"
          defaultValue={init_producter ? init_producter : ""}
          onChange={(e) => onProducterChange(e)}
        >
          {producter_select_elements}
        </select>
      </div>
      <div className="grid grid-cols-2 justify-between">
        Год:{" "}
        <div className="border">
          <input
            className="text-center"
            placeholder="От"
            defaultValue={init_year[0]}
            onChange={(e) => onYearFromChange(e)}
          />{" "}
          <input
            className="text-center"
            placeholder="До"
            defaultValue={init_year[1]}
            onChange={(e) => onYearToChange(e)}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 justify-between">
        Только в наличии:{" "}
        <input
          className="text-center overflow-hidden border"
          type="checkbox"
          defaultChecked={init_exists}
          onChange={(e) => onCheckExistToggle(e)}
        />
      </div>
      <div className="grid grid-cols-2 justify-between">
        Рейтинг:{" "}
        <input
          className="text-center overflow-hidden border"
          type="number"
          defaultValue={init_rate ? Number(init_rate) : ""}
          onChange={(e) => onRateChange(e)}
        />
      </div>
      <div className="grid grid-cols-2 justify-between">
        Тематика:{" "}
        <select
          className="text-center overflow-hidden border"
          defaultValue={init_theme}
          onChange={(e) => onThemeChange(e)}
        >
          {theme_select_elements}
        </select>
      </div>
      <div className="grid grid-cols-2 justify-between">
        Цена:{" "}
        <div className="border">
          <input
            className="text-center"
            placeholder="От"
            defaultValue={init_price[0]}
            onChange={(e) => onPriceFromChange(e)}
          />{" "}
          <input
            className="text-center"
            placeholder="До"
            defaultValue={init_price[1]}
            onChange={(e) => onPriceToChange(e)}
          />
        </div>
      </div>
    </div>
  );
};

export default Filters;
