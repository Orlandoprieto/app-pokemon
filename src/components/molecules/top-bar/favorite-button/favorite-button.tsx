import Entypo from "@expo/vector-icons/Entypo";
import { TouchableOpacity } from "react-native";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}

const FavoriteButton = ({ isFavorite, onToggle }: FavoriteButtonProps) => {
  return (
    <TouchableOpacity onPress={onToggle}>
      <Entypo name={isFavorite ? "heart" : "heart-outlined"} size={30} color="black" />
    </TouchableOpacity>
  );
};

export default FavoriteButton;
