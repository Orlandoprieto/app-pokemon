import PokemonImage from "@components/atoms/pokemon-image/pokemon-image";
import Text from "@components/atoms/text/text";
import { space } from "@constants/space";
import { StyleSheet, View } from "react-native";

interface HeaderDetailsProp {
  name: string;
  urlImage: string;
  id: number;
}

const HeaderDetails = ({ id, name, urlImage }: HeaderDetailsProp) => {
  return (
    <View
      style={{
        alignItems: "center",
        padding: space.l_0_5,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          gap: space.xxxxl_0_5,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <Text variant="h1">{name}</Text>
          <Text isBold variant="body">{`#${id}`}</Text>
        </View>
      </View>
      <View style={{ paddingVertical: space.l_0_5 }}>
        <PokemonImage size="large" url={urlImage} />
      </View>
    </View>
  );
};

const sttles = StyleSheet.create({});

export default HeaderDetails;
