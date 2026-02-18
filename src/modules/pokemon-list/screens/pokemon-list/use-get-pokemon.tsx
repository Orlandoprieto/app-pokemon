import { IPokemonListItem } from "@modules/pokemon-list/domain/pokemon-list-reponse";
import PokemonListRepositoryApi from "@modules/pokemon-list/infrastructure/pokemon-list-repository-api";
import { PokemonType } from "@modules/shared/domain/pokemon-type";
import { useEffect, useRef, useState } from "react";
import apiClient from "../../../../api/client";
import { PokemonTypeFilter } from "./pokemon-filters/pokemon-types";

const LIMIT = 10;

const useGetPokemons = (type: PokemonTypeFilter) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pokemonsList, setPokemonsList] = useState<IPokemonListItem[]>([]);
  const pokemonListRepositoryApi = new PokemonListRepositoryApi(apiClient);
  const offset = useRef<number>(0);
  const canLoadMore = useRef<boolean>(true);

  const getPokemons = async () => {
    if (!canLoadMore.current) return;

    setIsLoading(true);
    try {
      const response = await pokemonListRepositoryApi.getPokemons(LIMIT, offset.current);
      canLoadMore.current = Boolean(response.next);
      setPokemonsList((prevList) => [...prevList, ...response.results]);
    } catch (error) {
      console.error("useGetPokemonList", error);
    } finally {
      setIsLoading(false);
      offset.current += LIMIT;
    }
  };

  const getPokemonsByType = async () => {
    setIsLoading(true);

    try {
      const response = await pokemonListRepositoryApi.getPokemonsByType(type as PokemonType);
      const pokemonsByType: IPokemonListItem[] = response.pokemon
        .map((item) => ({
          name: item.pokemon.name,
          url: item.pokemon.url,
        }))
        .slice(0, 50);

      setPokemonsList(pokemonsByType);
    } catch (error) {
      console.error("getPokemonsByType", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setPokemonsList([]);
    canLoadMore.current = true;

    if (type === "all") {
      getPokemons();
    } else {
      getPokemonsByType();
      offset.current = 0;
      canLoadMore.current = false;
    }
  }, [type]);

  return {
    pokemonsList,
    getPokemons,
    isLoading,
    canLoadMore: canLoadMore.current,
  };
};

export default useGetPokemons;
