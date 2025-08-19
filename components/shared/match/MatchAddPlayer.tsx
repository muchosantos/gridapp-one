import { AntDesign } from "@expo/vector-icons";
import { Pressable, View } from "react-native";

interface MatchAddPlayerProps {
  onPress:() => void
}
const MatchAddPlayer = ({onPress}:MatchAddPlayerProps) => {

  return (
    <View>
      <Pressable
        onPress={onPress}
        style={{
          width: 100,
          height: 100,
          borderRadius: 100,
          backgroundColor: "#cecece",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <AntDesign name="plus" size={40} color="black" />
      </Pressable>
    </View>
  );
};

export default MatchAddPlayer
