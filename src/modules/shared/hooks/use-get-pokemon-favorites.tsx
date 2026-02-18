import { Pokemon } from "@modules/shared/domain/pokemon";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import PokemonFavoritesStorageRepository from "../infrastructure/pokemon-favorites-repository-api";

const pokemonFavoritesStorageRepository = new PokemonFavoritesStorageRepository();

const usePokemonFavorites = (pokemon?: Pokemon) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [pokemonData, setPokemonData] = useState<Pokemon[]>([]);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  const get = async () => {
    setIsLoading(true);
    try {
      const response = await pokemonFavoritesStorageRepository.getFavorites();
      setPokemonData(response);
      setIsFavorite(response.some((p) => p.name == pokemon?.name));
    } catch (error) {
      console.error("useGetPokemonFavorites:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const remove = async () => {
    setIsLoading(true);
    try {
      if (!pokemon) return;
      const response = await pokemonFavoritesStorageRepository.removeFavorite(pokemon.name);
      setPokemonData(response);
      setIsFavorite(false);
    } catch (error) {
      console.error("useGetPokemonFavorites:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const add = async () => {
    setIsLoading(true);
    try {
      if (!pokemon) return;
      const response = await pokemonFavoritesStorageRepository.addFavorite(pokemon);
      setPokemonData(response);
      setIsFavorite(true);
    } catch (error) {
      console.error("useGetPokemonFavorites:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      get();
    }, [pokemon]),
  );

  return { pokemonData, remove, add, isLoading, isFavorite };
};

export default usePokemonFavorites;
