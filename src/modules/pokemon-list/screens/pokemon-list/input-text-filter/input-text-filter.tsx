import TextInput from "@components/molecules/text-input/text-input";
import { space } from "@constants/space";
import { StyleSheet, View } from "react-native";
import usePokemonListScreenContext from "../use-pokemon-context";

const InputTextFilter = () => {
  const { textFilter, setTextFilter } = usePokemonListScreenContext();
  return (
    <View style={styles.containerInput}>
      <TextInput placeholder="Buscar por nombre" onChangeText={setTextFilter} text={textFilter} />
    </View>
  );
};

const styles = StyleSheet.create({
  containerInput: {
    paddingHorizontal: space.l_0_5,
  },
});

export default InputTextFilter;
