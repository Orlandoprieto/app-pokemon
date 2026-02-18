import { StackNavigationProp } from "@react-navigation/stack";
import { PokemonListRoutes } from "./pokemon-list-navigator-routes";

export type PokemonListStackTypes = {
  [PokemonListRoutes.PokemonListScreen]: undefined;
};

export type PokemonListStackNavigation =
  StackNavigationProp<PokemonListStackTypes>;
