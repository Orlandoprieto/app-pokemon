import PokemonListRepositoryApi from "@modules/pokemon-list/infrastructure/pokemon-list-repository-api";
import { useEffect, useState } from "react";
import apiClient from "src/api/client";
import { Pokemon } from "../domain/pokemon";

const pokemonListRepositoryApi = new PokemonListRepositoryApi(apiClient);

const useGetPokemonData = (namePokemon: string) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pokemon, setPokemon] = useState<Pokemon | undefined>(undefined);

  const dataPokemon = async () => {
    setIsLoading(true);
    try {
      const [resData] = await Promise.all([
        pokemonListRepositoryApi.getPokemonsDetail(namePokemon),
        //pokemonFavoritesStorageRepository.isFavorite(namePokemon),
      ]);

      setPokemon(resData);
    } catch (error) {
      console.error("useGetPokemonData:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    dataPokemon();
  }, []);

  return { pokemon, isLoading };
};

export default useGetPokemonData;
