import Text from "@components/atoms/text/text";
import ScreenContainer from "@components/molecules/screen-container/screen-container";
import Topbar from "@components/molecules/top-bar/top-bar";
import { space } from "@constants/space";
import { StyleSheet, View } from "react-native";
import PokemonList from "./pokemon-list/pokemon-list";

const PokemonFavoriteScreen = () => {
  return (
    <ScreenContainer>
      <Topbar>
        <Topbar.BackButton />
      </Topbar>
      <View style={styles.container}>
        <Text variant="h1">Favoritos</Text>
      </View>
      <PokemonList />
    </ScreenContainer>
  );
};

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: space.l_0_5,
  },
});

export default PokemonFavoriteScreen;
