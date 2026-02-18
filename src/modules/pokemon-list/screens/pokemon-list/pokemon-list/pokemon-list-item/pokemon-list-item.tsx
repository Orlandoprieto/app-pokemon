import PokemonCard from "@components/molecules/pokemon-item/pokemon-item";
import { AppRootNavigationRoutes } from "@modules/app-root/navigation/app-root-navigation-routes";
import { AppRootNavigationStackProp } from "@modules/app-root/navigation/app-root-navigation-types";
import { PokemonDetailRoutes } from "@modules/pokemon-detail/navigation/pokemon-detail-navigator-routes";
import { useNavigation } from "@react-navigation/native";
import React, { memo, useCallback } from "react";
import useGetPokemonData from "../../../../../shared/hooks/use-get-pokemon-data";

interface PokemonListItemProps {
  namePokemon: string;
}

const PokemonListItem = ({ namePokemon }: PokemonListItemProps) => {
  const navigation = useNavigation<AppRootNavigationStackProp>();

  const navigateToDetail = useCallback(() => {
    navigation.navigate(AppRootNavigationRoutes.PokemonDetailContainer, {
      screen: PokemonDetailRoutes.PokemonDetailScreen,
      params: {
        name: namePokemon,
      },
    });
  }, [navigation, namePokemon]);

  const { pokemon } = useGetPokemonData(namePokemon);

  return <PokemonCard onPress={navigateToDetail} pokemon={pokemon} />;
};

export default memo(PokemonListItem);
