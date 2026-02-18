import ScreenContainer from "@components/molecules/screen-container/screen-container";
import { View } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

const PokemonDetailSkeleton = () => {
  return (
    <ScreenContainer>
      <SkeletonPlaceholder>
        <View style={{ flex: 1 }}>
          {/* Header verde */}
          <View
            style={{
              height: 300,
              padding: 24,
            }}
          >
            <View
              style={{
                width: 160,
                height: 32,
                borderRadius: 8,
                marginBottom: 16,
              }}
            />

            {/* Imagen */}
            <View
              style={{
                alignSelf: "center",
                width: 180,
                height: 180,
                borderRadius: 90,
              }}
            />
          </View>

          {/* Card blanca */}
          <View
            style={{
              flex: 1,
              backgroundColor: "#FFF",
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              padding: 24,
              marginTop: -40,
            }}
          >
            {/* Tabs */}
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 24,
              }}
            >
              {Array.from({ length: 4 }).map((_, index) => (
                <View
                  key={index}
                  style={{
                    width: 60,
                    height: 16,
                    borderRadius: 8,
                  }}
                />
              ))}
            </View>

            {/* Info rows */}
            {Array.from({ length: 5 }).map((_, index) => (
              <View
                key={index}
                style={{
                  height: 20,
                  borderRadius: 8,
                  marginBottom: 16,
                }}
              />
            ))}
          </View>
        </View>
      </SkeletonPlaceholder>
    </ScreenContainer>
  );
};

export default PokemonDetailSkeleton;
