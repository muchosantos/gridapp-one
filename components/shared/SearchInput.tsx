import { MaterialIcons } from "@expo/vector-icons";
import { TextInput, View } from "react-native";

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
}

const SearchInput = ({ value, onChangeText }: SearchInputProps) => {
  return (
    <View
      style={{
        position: "relative",
        justifyContent: "center",
        width: "100%",
        marginTop: 20,
      }}
    >
      <TextInput
        placeholder="Pretražite"
        placeholderTextColor="#999"
        value={value}
        onChangeText={onChangeText}
        style={{
          paddingVertical: 10,
          borderRadius: 20,
          backgroundColor: "#f0f0f0",
          paddingHorizontal: 15,
          paddingRight: 40,
          fontSize: 14,
          color: "#000",
        }}
      />
      <MaterialIcons
        name="search"
        size={20}
        color="#999"
        style={{
          position: "absolute",
          right: 15,
        }}
      />
    </View>
  );
};


export default SearchInput;
