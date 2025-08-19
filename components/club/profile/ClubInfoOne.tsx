import CustomText from "@/components/shared/CustomText";
import { EvilIcons, FontAwesome, MaterialIcons } from "@expo/vector-icons";
import { View } from "react-native";
import CourtIcon from "./CourtIcon";

interface ClubInfoOneProps {
  sport: string;
  courts: string;
  price: string;
  location: string;
}
const ClubInfoOne = ({ sport, courts, price, location }: ClubInfoOneProps) => {
  const clubInfoOne = [
    {
      label: `Sport - ${sport}`,
      icon: <MaterialIcons name="sports-tennis" size={26} color="black" />,
    },
    {
      label: `2 terena - Outdoor`,
      icon: <CourtIcon />,
    },
    {
      label: `${price} RSD - 1h`,
      icon: <FontAwesome name="credit-card-alt" size={26} color="black" />,
    },
    {
      label: `${location}`,
      icon: <EvilIcons name="location" size={34} color="black" />,
    },
  ];

  return (
    <View style={{ paddingHorizontal: 20 }}>
      {clubInfoOne.map((item, i) => (
        <View
          key={i}
          style={{
            flexDirection: "row",
            gap: 10,
            marginVertical: 10,
            alignItems: "center",
          }}
        >
          <View>{item.icon}</View>
          <CustomText style={{ fontSize: 16 }}>{item.label}</CustomText>
        </View>
      ))}
    </View>
  );
};

export default ClubInfoOne;
