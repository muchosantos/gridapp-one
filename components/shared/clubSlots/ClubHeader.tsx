import { EvilIcons } from "@expo/vector-icons";
import { Image, Pressable, View } from "react-native";
import CustomText from "../CustomText";

const ClubHeader = ({
  coverImage,
  title,
  location,
  onPress,
}: {
  coverImage: string;
  title: string;
  location: string;
  onPress?:() => void
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        position: "relative",
        width: "100%",
        height: 150,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        source={{ uri: coverImage }}
        style={{ width: "100%", height: "100%", resizeMode: "cover" }}
      />
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "black",
          opacity: 0.5,
        }}
      />

      <View
        style={{
          position: "absolute",
          bottom: 20,
          left: 20,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <CustomText
            weight="bold"
            style={{
              color: "white",
              fontSize: 20,
              letterSpacing: -1,
            }}
          >
            {title}
          </CustomText>
          <EvilIcons name="external-link" size={24} color="#fff" />
        </View>
        <CustomText
          style={{
            color: "white",
            letterSpacing: -0.5,
          }}
        >
          {location}
        </CustomText>
      </View>
    </Pressable>
  );
};

export default ClubHeader;
