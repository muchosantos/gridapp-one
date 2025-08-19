import { View } from "react-native";
import BasicButton from "../shared/BasicButton";

// moze kada budes pravio da staivs umesto follow i send message = Pozovite na meč
interface ProfilePlayerCTAProps {
  onPress: () => void;
  title: string;
}
const ProfilePlayerCTA = ({ onPress, title }: ProfilePlayerCTAProps) => {
  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: 20,
        justifyContent: "space-between",
        marginTop: 10,
      }}
    >
      <View style={{ width: "100%" }}>
        <BasicButton
          title={title}
          onPress={onPress}
          color={"#3053D7"}
        />
      </View>
    </View>
  );
};

export default ProfilePlayerCTA;
