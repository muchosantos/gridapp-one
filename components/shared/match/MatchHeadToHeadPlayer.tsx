import { Image, Pressable, View } from "react-native";

import CustomText from "../CustomText";

interface MatchHeadToHeadPlayerProps {
  name: string;
  score: number;
  right?: boolean;
  profileImage: string | undefined;
}

const MatchHeadToHeadPlayer: React.FC<MatchHeadToHeadPlayerProps> = ({
  name,
  profileImage,
  score,
  right = false,
}) => {
  return (
    <Pressable
      onPress={() => console.log("igrac profile")}
      style={{
        flexDirection: right ? "row-reverse" : "row", // flip redosled
        gap: 10,
        alignItems: "center",
        width: "50%",
      }}
    >
      <Image
        style={{
          width: 60,
          height: 60,
          borderRadius: 1000,
          backgroundColor: "#cecece",
        }}
        source={{ uri: profileImage }}
      />
      <View
        style={{
          alignItems: right ? "flex-end" : "flex-start", // poravnanje teksta
        }}
      >
        <CustomText weight="bold" style={{ fontSize: 25 }}>
          {score}
        </CustomText>
        <CustomText>{name}</CustomText>
      </View>
    </Pressable>
  );
};

export default MatchHeadToHeadPlayer;
