import Text from "@components/atoms/text/text";
import { space } from "@constants/space";
import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";

interface EmptyListProps {
  title?: string;
  description?: string;
  image?: ImageSourcePropType;
}

const DEFAULT_IMAGE = require("@images/empty-img.png");

const EmptyList = ({
  title = "No se encontraron Pokémon",
  description = "No hay resultados con los filtros actuales. Probá cambiando la búsqueda.",
  image = DEFAULT_IMAGE,
}: EmptyListProps) => {
  return (
    <View style={styles.container}>
      <Image style={styles.image} source={image} />
      <Text variant="h2">{title}</Text>
      <Text variant="body" style={styles.description}>
        {description}
      </Text>
    </View>
  );
};

export default EmptyList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: space.s_0_5,
  },
  image: {
    height: 100,
    width: 100,
  },
  description: {
    textAlign: "center",
  },
});
