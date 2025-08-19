import { Ionicons } from "@expo/vector-icons";
import { View } from "react-native";
import CustomText from "../shared/CustomText";

interface ProfilePlayerDescriptionProps {
  location: string;
  dob: string;
}

const ProfilePlayerDescription = ({
  location,
  dob,
}: ProfilePlayerDescriptionProps) => {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          marginBottom: 10,
          marginTop:40
        }}
      >
        <Ionicons name="location" size={24} color="#7a7a7a" />
        <CustomText style={{ color: "#000" }}>{location}</CustomText>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          marginBottom: 10,
        }}
      >
        <Ionicons name="calendar" size={24} color="#7a7a7a" />
        <CustomText style={{ color: "#000" }}>{dob}</CustomText>
      </View>

      {/* <CustomText weight="regular" style={{ fontSize: 14, color: "#7a7a7a" }}>
        Pozdrav dobri ljudi. Posvećen tenisu, porodici i pivu. Aktivni ucesnik
        Teniskog kluba Svilajnac zadnjih 10 godina.
      </CustomText> */}
    </View>
  );
};

export default ProfilePlayerDescription;
