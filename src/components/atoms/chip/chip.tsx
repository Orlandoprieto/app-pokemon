import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

interface ChipProps<T> {
  value: T;
  label: string;
  onClick: (value: T) => void;
  disabled?: boolean;
  isSelected?: boolean;
}

const Chip = <T,>({
  label,
  disabled = false,
  isSelected = false,
  onClick,
  value,
}: ChipProps<T>) => {
  const handlePress = () => {
    if (disabled) return;
    onClick(value);
  };

  return (
    <TouchableOpacity
      style={[styles.chip, isSelected && styles.selected]}
      onPress={handlePress}
      disabled={disabled}
    >
      <Text style={[isSelected && styles.textSelected]}>{label}</Text>
    </TouchableOpacity>
  );
};

export default Chip;
