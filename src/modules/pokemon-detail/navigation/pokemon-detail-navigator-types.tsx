import { StackNavigationProp } from "@react-navigation/stack";
import { PokemonDetailRoutes } from "./pokemon-detail-navigator-routes";

export type PokemonDetailStackTypes = {
  [PokemonDetailRoutes.PokemonDetailScreen]: { name: string };
};

export type PokemonDetailStackNavigation =
  StackNavigationProp<PokemonDetailStackTypes>;
