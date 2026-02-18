import { Dimensions, View } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

const PokemonListSkeleton = () => {
  return (
    <SkeletonPlaceholder>
      <View style={{ padding: 16 }}>
        {/* Header */}
        <View
          style={{
            width: 120,
            height: 28,
            borderRadius: 8,
            marginBottom: 24,
          }}
        />

        {/* Grid */}
        {Array.from({ length: 6 }).map((_, index) => (
          <View
            key={index}
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <View
              style={{
                width: CARD_WIDTH,
                height: 120,
                borderRadius: 16,
              }}
            />
            <View
              style={{
                width: CARD_WIDTH,
                height: 120,
                borderRadius: 16,
              }}
            />
          </View>
        ))}
      </View>
    </SkeletonPlaceholder>
  );
};

export default PokemonListSkeleton;
