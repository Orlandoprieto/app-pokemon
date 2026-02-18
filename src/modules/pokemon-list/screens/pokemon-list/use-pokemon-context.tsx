import { IPokemonListItem } from "@modules/pokemon-list/domain/pokemon-list-reponse";
import { createContext, useContext } from "react";
import { PokemonTypeFilter } from "./pokemon-filters/pokemon-types";

interface ContextType {
  setFilterByType: (filterBy: PokemonTypeFilter) => void;
  filterByType: PokemonTypeFilter;
  pokemonsList: IPokemonListItem[];
  isLoading: boolean;
  getPokemons: () => void;
  textFilter: string;
  setTextFilter: (text: string) => void;
  canLoadMore: boolean;
}

export const PokemonListContext = createContext<ContextType | null>(null);

const usePokemonListScreenContext = () => {
  const context = useContext(PokemonListContext);
  if (!context) {
    throw new Error("Debe usarse dentro de un PokemonListScreen");
  }
  return context;
};

export default usePokemonListScreenContext;
