import { useState } from "react";
import Filters from "./Filters";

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
        <div className="absolute z-20 top-10 bg-gray-100 p-5">
          <div className="flex gap-50">
            <button onClick={() => setType("filters")}>Фильтры</button>
            <button onClick={() => setType("sorters")}>Сортировки</button>
          </div>
          {type != "" && type == "filters" ? (
            <div className="bg-gray-300 p-5">
              <Filters />
            </div>
          ) : (
            type
          )}
        </div>
      )}
    </div>
  );
};

export default SearchOptions;
