import { View } from "react-native";
import { TextInput } from "react-native-gesture-handler";


interface AddResultSheetInputProps {
  result: string;
  setResult: React.Dispatch<React.SetStateAction<string>>;
}
const MatchAddResultSheetInput = ({
  result,
  setResult,
}: AddResultSheetInputProps) => {
  return (
    <View style={{ padding: 20 }}>
      <TextInput
        value={result}
        autoFocus={true}
        onChangeText={(text) => {
          // Zadrži samo cifre, do 2 karaktera
          const digitsOnly = text.replace(/[^0-9]/g, "").slice(0, 1);
          setResult(digitsOnly);
        }}
        keyboardType="number-pad"
        maxLength={2}
        placeholder="–"
        style={{
          width: 72, // povećano da stane lepo i 2 cifre
          height: 56,
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 8,
          fontSize: 24,
          textAlign: "center",
        }}
      />
    </View>
  );
};

export default MatchAddResultSheetInput