import PokemonDetailContainer from "@modules/pokemon-detail/pokemon-detail-container";
import PokemonFavoritesContainer from "@modules/pokemon-favorites/pokemon-favorites-container";
import PokemonListContainer from "@modules/pokemon-list/pokemon-list-container";
import { createStackNavigator } from "@react-navigation/stack";
import { AppRootNavigationRoutes } from "./app-root-navigation-routes";
import { AppRootNavigationStackTypes } from "./app-root-navigation-types";

const Stack = createStackNavigator<AppRootNavigationStackTypes>();

const AppRootNavigationStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={AppRootNavigationRoutes.PokemonListContainer}
        component={PokemonListContainer}
      />
      <Stack.Screen
        name={AppRootNavigationRoutes.PokemonDetailContainer}
        component={PokemonDetailContainer}
      />
      <Stack.Screen
        name={AppRootNavigationRoutes.PokemonFavoritesContainer}
        component={PokemonFavoritesContainer}
      />
    </Stack.Navigator>
  );
};

export default AppRootNavigationStack;
