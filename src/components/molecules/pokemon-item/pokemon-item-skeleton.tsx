import { View } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

export const PokemonCardSkeleton = () => {
  return (
    <View>
      <SkeletonPlaceholder>
        <View
          style={{
            width: "100%",
            height: 100,
            borderRadius: 20,
            padding: 16,
          }}
        >
          {/* Nombre */}
          <View
            style={{
              width: 80,
              height: 16,
              borderRadius: 8,
              marginBottom: 8,
            }}
          />
        </View>
      </SkeletonPlaceholder>
    </View>
  );
};
