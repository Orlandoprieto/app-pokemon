import PokemonImage from "@components/atoms/pokemon-image/pokemon-image";
import Text from "@components/atoms/text/text";
import { getColorByType } from "@constants/get-color-by-type";
import { space } from "@constants/space";
import { Pokemon } from "@modules/shared/domain/pokemon";
import { StyleSheet, TouchableOpacity, View } from "react-native";
interface PokemonCardProps {
  pokemon: Pokemon | undefined;
  onPress: () => void;
}

const PokemonCard = ({ pokemon, onPress }: PokemonCardProps) => {
  if (!pokemon) {
    return null;
  }

  const bgColor = getColorByType[pokemon.types[0].type.name];

  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, { backgroundColor: bgColor }]}>
      <PokemonImage size="medium" url={pokemon.sprites.other.dream_world.front_default} />
      <View>
        <Text variant="body-white">{`#${pokemon.id}`}</Text>
        <Text variant="body-white" ellipsizeMode="middle" numberOfLines={1} isBold>
          {pokemon.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    height: 100,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: space.s_0_5,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
});

export default PokemonCard;
