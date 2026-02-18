import ButtonAbsoluteAction from "@components/atoms/button-absolute/button-absolute";
import ScreenContainer from "@components/molecules/screen-container/screen-container";
import Entypo from "@expo/vector-icons/Entypo";
import { AppRootNavigationRoutes } from "@modules/app-root/navigation/app-root-navigation-routes";
import { AppRootNavigationStackProp } from "@modules/app-root/navigation/app-root-navigation-types";
import { IPokemonListItem } from "@modules/pokemon-list/domain/pokemon-list-reponse";
import { useNavigation } from "@react-navigation/native";
import { View } from "react-native";
import InputTextFilter from "./input-text-filter/input-text-filter";
import PokemonFilters from "./pokemon-filters/pokemon-filters";
import PokemonList from "./pokemon-list/pokemon-list";
import { styles } from "./styles";
import useGetPokemons from "./use-get-pokemon";
import { PokemonListContext } from "./use-pokemon-context";
import usePokemonFilters from "./use-pokemon-filters";

const getPokemonsByName = (data: IPokemonListItem[], filterBy: string): IPokemonListItem[] => {
  if (filterBy) {
    return data.filter((item) => item.name.toLowerCase().includes(filterBy.toLowerCase()));
  }
  return data;
};

const PokemonListScreen = () => {
  const navigation = useNavigation<AppRootNavigationStackProp>();
  const filters = usePokemonFilters();
  const data = useGetPokemons(filters.filterByType);
  const pokemonsResult = getPokemonsByName(data.pokemonsList, filters.textFilter);

  const navigateToFavorites = () => {
    navigation.navigate(AppRootNavigationRoutes.PokemonFavoritesContainer);
  };

  return (
    <ScreenContainer>
      <PokemonListContext.Provider
        value={{
          ...filters,
          ...data,
          pokemonsList: pokemonsResult,
        }}
      >
        <View style={styles.container}>
          <PokemonFilters />
          <InputTextFilter />
          <PokemonList />
          <ButtonAbsoluteAction onPress={navigateToFavorites}>
            <Entypo name={"heart"} size={30} color="white" />
          </ButtonAbsoluteAction>
        </View>
      </PokemonListContext.Provider>
    </ScreenContainer>
  );
};

export default PokemonListScreen;
