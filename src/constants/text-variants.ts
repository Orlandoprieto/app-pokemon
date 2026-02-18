import { StyleProp, TextStyle } from "react-native";

export const getTextVariant: Record<string, StyleProp<TextStyle>> = {
  h1: { fontSize: 32, fontWeight: "700", color: "#111827" },
  "h1-white": { fontSize: 32, fontWeight: "700", color: "white" },
  h2: { fontSize: 24, fontWeight: "600", color: "#111827" },
  "h2-white": { fontSize: 24, fontWeight: "600", color: "white" },
  h3: { fontSize: 20, fontWeight: "600", color: "#374151" },
  body: { fontSize: 16, fontWeight: "400", color: "#374151" },
  "body-white": { fontSize: 16, fontWeight: "400", color: "white" },
  caption: { fontSize: 12, fontWeight: "400", color: "#6B7280" },
};
