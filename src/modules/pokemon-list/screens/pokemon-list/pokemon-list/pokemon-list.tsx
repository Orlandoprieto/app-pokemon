import Loader from "@components/atoms/loader/loader";
import { useCallback } from "react";
import { FlatList, ListRenderItem } from "react-native";
import EmptyList from "../../../../../components/molecules/empty-list/empty-list";
import usePokemonListScreenContext from "../use-pokemon-context";
import PokemonListItem from "./pokemon-list-item/pokemon-list-item";
import { styles } from "./styles";

const PokemonList = () => {
  const { pokemonsList, isLoading, getPokemons, canLoadMore } = usePokemonListScreenContext();

  const renderItem: ListRenderItem<{ name: string }> = useCallback(
    ({ item }) => <PokemonListItem namePokemon={item.name} />,
    [],
  );

  return (
    <FlatList
      numColumns={2}
      data={pokemonsList}
      renderItem={renderItem}
      keyExtractor={(item) => item.name}
      onEndReached={canLoadMore && !isLoading ? getPokemons : null}
      contentContainerStyle={styles.contentContainer}
      columnWrapperStyle={styles.columnWrapperStyle}
      ListFooterComponent={isLoading ? <Loader isLoading /> : null}
      ListEmptyComponent={!isLoading ? <EmptyList /> : null}
    />
  );
};

export default PokemonList;
