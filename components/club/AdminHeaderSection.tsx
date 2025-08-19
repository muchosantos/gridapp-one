import { Image, View } from "react-native";
import CustomText from "../shared/CustomText";

interface AdminHeaderInfoSectionProps {
  profile_image: string;
  name: string;
  location: string;
}
const AdminHeaderInfoSection = ({
  profile_image,
  name,
  location,
}: AdminHeaderInfoSectionProps) => {
  return (
    <View style={{ marginTop: 20, paddingBottom: 10 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        {/* image placeholder za sada */}
        <Image
          resizeMode="cover"
          source={{ uri: profile_image! }}
          style={{
            width: 75,
            height: 75,
            borderRadius: 1000,
            backgroundColor: "#cecece",
          }}
        />

        <View>
          <CustomText
            weight="bold"
            style={{
              color: "#fff",
              fontSize: 20,
              marginBottom: 10,
              letterSpacing: -0.8,
            }}
          >
            {name}
          </CustomText>
          <CustomText style={{ color: "#fff" }}>{location}</CustomText>
        </View>
      </View>
    </View>
  );
};

export default AdminHeaderInfoSection;
