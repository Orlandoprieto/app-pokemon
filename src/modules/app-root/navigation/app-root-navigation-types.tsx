import { PokemonDetailStackTypes } from "@modules/pokemon-detail/navigation/pokemon-detail-navigator-types";
import { NavigatorScreenParams } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { AppRootNavigationRoutes } from "./app-root-navigation-routes";

export type AppRootNavigationStackTypes = {
  [AppRootNavigationRoutes.PokemonListContainer]: undefined;
  [AppRootNavigationRoutes.PokemonDetailContainer]: NavigatorScreenParams<PokemonDetailStackTypes>;
  [AppRootNavigationRoutes.PokemonFavoritesContainer]: undefined;
};

export type AppRootNavigationStackProp =
  StackNavigationProp<AppRootNavigationStackTypes>;
