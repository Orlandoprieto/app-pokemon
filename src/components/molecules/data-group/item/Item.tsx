import Text from "@components/atoms/text/text";
import { View } from "react-native";
import { styles } from "./styles";

interface ItemProps {
  name: string;
  value: string;
}

const Item = ({ name, value }: ItemProps) => {
  return (
    <View style={styles.row}>
      <Text numberOfLines={1} ellipsizeMode="tail" variant="caption">
        {name}
      </Text>

      <Text isBold variant="caption">
        {value}
      </Text>
    </View>
  );
};

export default Item;
