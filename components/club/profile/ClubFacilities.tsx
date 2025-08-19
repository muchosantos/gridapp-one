import CustomText from "@/components/shared/CustomText";
import {
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { ScrollView, View } from "react-native";

const facilityIcons: Record<string, React.ReactNode> = {
  Wifi: <Feather name="wifi" size={18} color="black" />,
  Kafić: (
    <MaterialCommunityIcons name="coffee-outline" size={18} color="black" />
  ),
  "Iznajmljivanje opreme": (
    <Ionicons name="tennisball-outline" size={18} color="black" />
  ),
  Parking: <FontAwesome5 name="parking" size={18} color="black" />,
  Svlačionica: (
    <MaterialCommunityIcons name="shower-head" size={18} color="black" />
  ),
};
interface Facility {
  label: string;
}

interface ClubFacilitesProps {
  facilities: Facility[];
}
const ClubFacilites = ({ facilities }: ClubFacilitesProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 20,
        marginTop: 20,
      }}
    >
      {facilities && facilities.map((item, i) => (
        <View
          key={i}
          style={{
            flexDirection: "row",
            gap: 10,
            marginRight: 10,
            alignItems: "center",
            borderWidth: 0.2,
            backgroundColor: "#fff",
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 6,
          }}
        >
          <View>{facilityIcons[item.label]}</View>
          <CustomText weight="regular" style={{ fontSize: 16 }}>
            {item.label}
          </CustomText>
        </View>
      ))}
    </ScrollView>
  );
};

export default ClubFacilites;
