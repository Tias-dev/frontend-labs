import { useState } from "react";
import Filters from "./Filters";
import Sorters from "./Sorters";

const SearchOptions = () => {
  const [clicked, setClicked] = useState(false);
  const [type, setType] = useState("");
  return (
    <div className="relative">
      <button
        onClick={() => {
          setClicked(!clicked);
        }}
      >
        Настройки поиска
      </button>
      {clicked && (
        <div className="absolute z-20 top-1/2 left-1/2 translate-y-5 -translate-x-1/2 bg-gray-100 p-5">
          <div className="flex gap-50">
            <button onClick={() => setType("filters")}>Фильтры</button>
            <button onClick={() => setType("sorters")}>Сортировки</button>
          </div>
          {type != "" && type == "filters" ? (
            <div className="bg-gray-300 p-5">
              <Filters />
            </div>
          ) : (
            <div className="bg-gray-300 p-5">
              <Sorters />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchOptions;
