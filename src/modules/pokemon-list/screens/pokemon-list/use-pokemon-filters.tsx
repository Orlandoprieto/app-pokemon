import { useState } from "react";
import { PokemonTypeFilter } from "./pokemon-filters/pokemon-types";

const usePokemonFilters = () => {
  const [filterByType, setFilterByType] = useState<PokemonTypeFilter>("all");
  const [textFilter, setTextFilter] = useState<string>("");

  return {
    filterByType,
    setFilterByType,
    textFilter,
    setTextFilter,
  };
};

export default usePokemonFilters;
