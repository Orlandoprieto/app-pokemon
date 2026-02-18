import { space } from "@constants/space";
import { View } from "react-native";
import Item from "./item/Item";
import Title from "./title/title";

interface DataProps {
  children: React.ReactNode;
}

const DataGroup = ({ children }: DataProps) => {
  return <View style={{ width: "100%", gap: space.s_0_5 }}>{children}</View>;
};

DataGroup.Item = Item;
DataGroup.Title = Title;

export default DataGroup;
