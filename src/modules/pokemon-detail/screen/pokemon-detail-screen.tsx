import ScreenContainer from "@components/molecules/screen-container/screen-container";
import Topbar from "@components/molecules/top-bar/top-bar";
import { getColorByType } from "@constants/get-color-by-type";
import useGetPokemonData from "@modules/shared/hooks/use-get-pokemon-data";
import usePokemonFavorites from "@modules/shared/hooks/use-get-pokemon-favorites";
import { RouteProp, useRoute } from "@react-navigation/native";
import { ScrollView } from "react-native";
import { PokemonDetailRoutes } from "../navigation/pokemon-detail-navigator-routes";
import { PokemonDetailStackTypes } from "../navigation/pokemon-detail-navigator-types";
import HeaderDetails from "./header-detail/header-detail";
import InfoDetail from "./info/info-detail";
import PokemonDetailSkeleton from "./pokemon-detail-screen-skeleton";

const PokemonDetailsScreen = () => {
  const {
    params: { name },
  } = useRoute<RouteProp<PokemonDetailStackTypes, PokemonDetailRoutes.PokemonDetailScreen>>();

  const { pokemon } = useGetPokemonData(name);
  const { add, remove, isFavorite } = usePokemonFavorites(pokemon);

  if (!pokemon) return <PokemonDetailSkeleton />;

  const toggleFavorites = () => (isFavorite ? remove() : add());

  const bgColor = getColorByType[pokemon.types[0].type.name];

  return (
    <ScreenContainer colorStatusBar={bgColor}>
      <ScrollView style={{ backgroundColor: bgColor }}>
        <Topbar>
          <Topbar.BackButton />
          <Topbar.FavoriteButton isFavorite={isFavorite} onToggle={toggleFavorites} />
        </Topbar>

        <HeaderDetails
          id={pokemon.id}
          name={pokemon.name}
          urlImage={pokemon.sprites.other.dream_world.front_default}
        />
        <InfoDetail pokemon={pokemon} />
      </ScrollView>
    </ScreenContainer>
  );
};

export default PokemonDetailsScreen;
