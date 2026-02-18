import { View } from "react-native";
import { SvgUri } from "react-native-svg";
import { sizeMap } from "./size-map";

interface PokemonImageProps {
  url: string;
  size?: "small" | "medium" | "large";
}

const PokemonImage = ({ url, size = "small" }: PokemonImageProps) => {
  const getSize = sizeMap[size];

  return (
    <View style={{ ...getSize }}>
      <SvgUri {...getSize} uri={url} />
    </View>
  );
};

export default PokemonImage;
