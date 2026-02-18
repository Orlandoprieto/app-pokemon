import { createStackNavigator } from "@react-navigation/stack";
import PokemonFavoriteScreen from "../screens/pokemon-favorite-screen";
import { PokemonFavoritesRoutes } from "./pokemon-favorites-navigator-routes";

const Stack = createStackNavigator();

const PokemonFavoritesNavigatorStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={PokemonFavoritesRoutes.PokemonFavoritesScreen}
        component={PokemonFavoriteScreen}
      />
    </Stack.Navigator>
  );
};

export default PokemonFavoritesNavigatorStack;
