import { space } from "@constants/space";
import { View } from "react-native";
import Item from "./item/Item";
import Title from "./title/title";

interface IndicatorProps {
  children: React.ReactNode;
}

const MetricGroup = ({ children }: IndicatorProps) => {
  return <View style={{ width: "100%", gap: space.s_0_5 }}>{children}</View>;
};

MetricGroup.Item = Item;
MetricGroup.Title = Title;

export default MetricGroup;
