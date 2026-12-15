import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React, { useCallback } from "react";

const Sorters = () => {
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

  const onYearChange: React.ComponentProps<"select">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) =>
      paramsChanger((params) => {
        if (e.target.value.length == 0) {
          params.delete("sorter-year");
        } else {
          params.set("sorter-year", e.target.value);
        }
      })(),
    [paramsChanger],
  );

  const onRateChange: React.ComponentProps<"select">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) =>
      paramsChanger((params) => {
        if (e.target.value.length == 0) {
          params.delete("sorter-rate");
        } else {
          params.set("sorter-rate", e.target.value);
        }
      })(),
    [paramsChanger],
  );

  const onPriceChange: React.ComponentProps<"select">["onChange"] = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) =>
      paramsChanger((params) => {
        if (e.target.value.length == 0) {
          params.delete("sorter-price");
        } else {
          params.set("sorter-price", e.target.value);
        }
      })(),
    [paramsChanger],
  );

  const init_year = searchParams.get("sorter-year") ?? "";
  const init_rate = searchParams.get("sorter-rate") ?? "";
  const init_price = searchParams.get("sorter-price") ?? "";

  return (
    <div className="grid grid-cols-1">
      <div className="flex justify-between">
        Год:{" "}
        <select
          className="border text-center"
          defaultValue={init_year}
          onChange={(e) => onYearChange(e)}
        >
          <option value="">-</option>
          <option value="plain">по возрастанию</option>
          <option value="inversed">по убыванию</option>
        </select>
      </div>
      <div className="flex justify-between">
        Рейтинг:{" "}
        <select
          className="border text-center"
          defaultValue={init_rate}
          onChange={(e) => onRateChange(e)}
        >
          <option value="">-</option>
          <option value="plain">по возрастанию</option>
          <option value="inversed">по убыванию</option>
        </select>
      </div>
      <div className="flex justify-between">
        Цена:{" "}
        <select
          className="border text-center"
          defaultValue={init_price}
          onChange={(e) => onPriceChange(e)}
        >
          <option value="">-</option>
          <option value="plain">по возрастанию</option>
          <option value="inversed">по убыванию</option>
        </select>
      </div>
    </div>
  );
};

export default Sorters;
