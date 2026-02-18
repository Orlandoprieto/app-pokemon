import { space } from "@constants/space";
import { ReactNode } from "react";
import { View } from "react-native";
import BackButton from "./back-button/back-button";
import FavoriteButton from "./favorite-button/favorite-button";

interface TopbarRootProps {
  children: ReactNode;
}

const Topbar = ({ children }: TopbarRootProps) => {
  return (
    <View
      style={{
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        paddingHorizontal: space.l_0_5,
        paddingVertical: space.xs_0_5,
      }}
    >
      {children}
    </View>
  );
};

Topbar.BackButton = BackButton;
Topbar.FavoriteButton = FavoriteButton;

export default Topbar;
