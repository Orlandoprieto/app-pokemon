import Chip from "@components/atoms/chip/chip";
import { ScrollView, View } from "react-native";
import usePokemonListScreenContext from "../use-pokemon-context";
import { PokemonTypeFilter, pokemonTypes } from "./pokemon-types";
import { styles } from "./styles";

const PokemonFilters = () => {
  const { filterByType, setFilterByType } = usePokemonListScreenContext();

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
      >
        {pokemonTypes.map((item) => (
          <Chip<PokemonTypeFilter>
            value={item.type}
            key={item.type}
            label={item.name}
            isSelected={item.type == filterByType}
            onClick={setFilterByType}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default PokemonFilters;
