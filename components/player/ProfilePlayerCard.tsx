import { Feather } from "@expo/vector-icons";
import { Image, View } from "react-native";
import CustomText from "../shared/CustomText";
import ScoreBox from "../shared/ScoreBox";


interface ProfilePlayerCardProps {
  profile_image:string;
  full_name:string;
  score:number
}

const ProfilePlayerCard = ({profile_image, full_name, score}: ProfilePlayerCardProps) => {
  
  return (
    <View
      style={{
        paddingHorizontal: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          padding: 3,
          borderWidth: 2,
          borderRadius: 30,
          borderColor: "#C3D82E",
        }}
      >
        <Image
          resizeMode="contain"
          source={{ uri:profile_image! }}
          style={{
            width: 120,
            height: 120,
            borderRadius: 30,
            backgroundColor: "#cecece",
          }}
        />
      </View>

      <CustomText
        weight="bold"
        style={{
          fontSize: 24,
          letterSpacing: -1,
          marginTop: 20,
          marginBottom: 10,
        }}
      >
        {full_name}
      </CustomText>
      <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
        <ScoreBox score={score} position font={14} padding={10} />
        <View
          style={{ padding: 10, backgroundColor: "#cecece", borderRadius: 8 }}
        >
          <Feather name="settings" size={20} color="#7a7a7a" />
        </View>
      </View>
    </View>
  );
};

export default ProfilePlayerCard;
