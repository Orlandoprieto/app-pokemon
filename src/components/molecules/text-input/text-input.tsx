import { space } from "@constants/space";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useEffect, useRef, useState } from "react";
import {
  TextInput as RNTextInput,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

interface TextInputProps {
  placeholder?: string;
  onChangeText: (text: string) => void;
  text: string;
}

const TextInput = ({ placeholder, onChangeText, text }: TextInputProps) => {
  const inputRef = useRef<RNTextInput>(null);
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const clearInput = () => onChangeText("");

  useEffect(() => {
    onChangeText(text);
  }, [text]);

  return (
    <View style={[styles.container, isFocused && styles.inputSelected]}>
      <RNTextInput
        value={text}
        onChangeText={onChangeText}
        ref={inputRef}
        placeholder={placeholder}
        style={styles.input}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {Boolean(text) && (
        <TouchableOpacity onPress={clearInput}>
          <AntDesign name="close" size={18} color="black" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "transparent",
    backgroundColor: "#eee",
    height: 40,
    borderRadius: 100,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: space.m_0_5,
  },
  input: {
    flex: 1,
  },
  inputSelected: {
    borderColor: "black",
  },
});

export default TextInput;
