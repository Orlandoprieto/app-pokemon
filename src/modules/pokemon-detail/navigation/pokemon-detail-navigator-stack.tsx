import { createStackNavigator } from "@react-navigation/stack";
import PokemonDetailsScreen from "../screen/pokemon-detail-screen";
import { PokemonDetailRoutes } from "./pokemon-detail-navigator-routes";

const Stack = createStackNavigator();

const PokemonDetailNavigatorStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name={PokemonDetailRoutes.PokemonDetailScreen}
        component={PokemonDetailsScreen}
      />
    </Stack.Navigator>
  );
};

export default PokemonDetailNavigatorStack;
