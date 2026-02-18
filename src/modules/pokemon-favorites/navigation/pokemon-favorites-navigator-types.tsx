import { StackNavigationProp } from "@react-navigation/stack";
import { PokemonFavoritesRoutes } from "./pokemon-favorites-navigator-routes";

export type PokemonFavoritesStackTypes = {
  [PokemonFavoritesRoutes.PokemonFavoritesScreen]: { name: string };
};

export type PokemonFavoritesStackNavigation = StackNavigationProp<PokemonFavoritesStackTypes>;
