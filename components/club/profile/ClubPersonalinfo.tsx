import CustomText from "@/components/shared/CustomText";
import {
  Fontisto,
  MaterialCommunityIcons,
  MaterialIcons
} from "@expo/vector-icons";
import { Linking, Pressable, View } from "react-native";

interface ClubPersonalInfoProps {
  phone_number: string;
  email: string;
  working_hours: string;
  location: string;
}
const ClubPersonalInfo = ({
  phone_number,
  email,
  working_hours,
  location,
}: ClubPersonalInfoProps) => {
  const thirdData = [
    {
      label: "Pozovite",
      value: phone_number,
      icon: <MaterialIcons name="smartphone" size={40} color="black" />,
      action: () => Linking.openURL(`tel:${phone_number}`),
    },
    {
      label: "Pošaljite mail",
      value: email,
      icon: <MaterialCommunityIcons name="email" size={40} color="black" />,
      action: () => Linking.openURL(`mailto:${email}`),
    },
    {
      label: "Pronadjite nas",
      value: location,
      icon: <Fontisto name="direction-sign" size={40} color="black" />,
      action: () =>
        Linking.openURL(
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            location
          )}`
        ),
    },
  ];

  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingTop: 20,
        flexDirection: "row",
        gap: 40,
        marginTop: 20,
        justifyContent: "space-between",
      }}
    >
      {thirdData.map((item, i) => (
        <Pressable
          onPress={item.action}
          key={i}
          style={{ justifyContent: "center", alignItems: "center" }}
        >
          <View
            style={{
              borderWidth: 2,
              borderRadius: 1000,
              alignSelf: "flex-start",
              padding: 20,
              backgroundColor: "#fff",
            }}
          >
            {item.icon}
          </View>

          <CustomText
            weight="bold"
            style={{ textAlign: "center", marginTop: 10, fontSize: 14 }}
          >
            {item.label}
          </CustomText>
        </Pressable>
      ))}
    </View>
  );
};

export default ClubPersonalInfo;
