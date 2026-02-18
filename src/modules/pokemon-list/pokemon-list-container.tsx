import ScreenContainer from "@components/molecules/screen-container/screen-container";
import PokemonListNavigatorStack from "./navigation/pokemon-list-navigator-stack";
const PokemonListContainer = () => {
  return (
    <ScreenContainer>
      <PokemonListNavigatorStack />
    </ScreenContainer>
  );
};
export default PokemonListContainer;
