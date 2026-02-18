import EmptyList from "@components/molecules/empty-list/empty-list";
import PokemonCard from "@components/molecules/pokemon-item/pokemon-item";
import { AppRootNavigationRoutes } from "@modules/app-root/navigation/app-root-navigation-routes";
import { AppRootNavigationStackProp } from "@modules/app-root/navigation/app-root-navigation-types";
import { PokemonDetailRoutes } from "@modules/pokemon-detail/navigation/pokemon-detail-navigator-routes";
import { Pokemon } from "@modules/shared/domain/pokemon";
import usePokemonFavorites from "@modules/shared/hooks/use-get-pokemon-favorites";
import { useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import { FlatList, ListRenderItem } from "react-native";
import { styles } from "./styles";

const PokemonList = () => {
  const { isLoading, pokemonData } = usePokemonFavorites();
  const navigation = useNavigation<AppRootNavigationStackProp>();

  const handleNavigateToDetail = useCallback(
    (name: string) => {
      navigation.navigate(AppRootNavigationRoutes.PokemonDetailContainer, {
        screen: PokemonDetailRoutes.PokemonDetailScreen,
        params: { name },
      });
    },
    [navigation],
  );

  const renderItem: ListRenderItem<Pokemon> = useCallback(
    ({ item }) => <PokemonCard pokemon={item} onPress={() => handleNavigateToDetail(item.name)} />,
    [],
  );

  return (
    <FlatList
      numColumns={2}
      data={pokemonData}
      renderItem={renderItem}
      contentContainerStyle={styles.contentContainer}
      columnWrapperStyle={styles.columnWrapperStyle}
      ListEmptyComponent={
        !isLoading ? (
          <EmptyList
            title="No tienes Pokémon favoritos"
            description="Aún no agregaste ningún Pokémon a favoritos. Explora la lista y marca los que más te gusten para verlos aquí."
          />
        ) : null
      }
    />
  );
};

export default PokemonList;
