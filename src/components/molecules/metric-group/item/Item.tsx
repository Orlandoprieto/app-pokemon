import Text from "@components/atoms/text/text";
import { View } from "react-native";
import { styles } from "./styles";

interface ItemProps {
  name: string;
  value: number;
  valueRef?: number;
}

const Item = ({ name, value, valueRef = 255 }: ItemProps) => {
  const percent = Math.min((value / valueRef) * 100, 100);

  return (
    <View style={styles.row}>
      <View style={styles.nameContainer}>
        <Text numberOfLines={1} ellipsizeMode="tail" variant="caption">
          {name}
        </Text>
      </View>

      <View style={styles.valueContainer}>
        <Text isBold variant="caption">
          {value}
        </Text>
      </View>

      <View style={styles.barContainer}>
        <View style={[styles.bar, { width: `${percent}%` }]} />
      </View>
    </View>
  );
};

export default Item;
