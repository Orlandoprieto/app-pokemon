import { createStackNavigator } from "@react-navigation/stack";
import PokemonListScreen from "../screens/pokemon-list/pokemon-list-screen";
import { PokemonListRoutes } from "./pokemon-list-navigator-routes";

const Stack = createStackNavigator();

const PokemonListNavigatorStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={PokemonListRoutes.PokemonListScreen}
        component={PokemonListScreen}
      />
    </Stack.Navigator>
  );
};

export default PokemonListNavigatorStack;
