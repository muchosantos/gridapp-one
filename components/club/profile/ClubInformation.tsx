import CustomText from "@/components/shared/CustomText";
import {
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
  SimpleLineIcons,
} from "@expo/vector-icons";
import React from "react";
import { ScrollView, View } from "react-native";
import ClubMapLocation from "./ClubMapLocation";

const ClubInformation = ({ admin }: any) => {
  const firstData = [
    {
      label: `${admin.sport}`,
      icon: <MaterialIcons name="sports-tennis" size={26} color="black" />,
    },
    {
      label: "2 dostupna terena na otvorenom",
      icon: <CourtIcon />,
    },
    {
      label: "500 RSD - 1h",
      icon: <FontAwesome name="credit-card-alt" size={20} color="black" />,
    },
  ];

  const secondData = [
    {
      label: "Wifi",
      icon: <Feather name="wifi" size={14} color="black" />,
    },
    {
      label: "Kafić",
      icon: (
        <MaterialCommunityIcons name="coffee-outline" size={14} color="black" />
      ),
    },
    {
      label: "Iznajmljivanje opreme",
      icon: <Ionicons name="tennisball-outline" size={14} color="black" />,
    },
    {
      label: "Parking",
      icon: <FontAwesome5 name="parking" size={14} color="black" />,
    },
    {
      label: "Svlačionica",
      icon: (
        <MaterialCommunityIcons name="shower-head" size={14} color="black" />
      ),
    },
  ];

  const thirdData = [
    {
      label: `${admin.phone_number}`,
      icon: (
        <SimpleLineIcons name="screen-smartphone" size={20} color="black" />
      ),
    },
    {
      label: `${admin.email}`,
      icon: <MaterialCommunityIcons name="email" size={20} color="black" />,
    },
    {
      label: `${admin.location}`,
      icon: <EvilIcons name="location" size={24} color="black" />,
    },
    {
      label: `${admin.working_hours}`,
      icon: <MaterialCommunityIcons name="hours-24" size={20} color="black" />,
    },
  ];

  return (
    <>
      <View style={{ marginVertical: 20, paddingHorizontal: 20 }}>
        <CustomText
          weight="bold"
          style={{
            fontSize: 20,
            fontWeight: "500",
            marginBottom: 15,
            letterSpacing: -0.5,
          }}
        >
          Informacije o klubu
        </CustomText>

        <View>
          {firstData.map((item, i) => (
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
              <CustomText>{item.label}</CustomText>
            </View>
          ))}
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
        }}
      >
        {secondData.map((item, i) => (
          <View
            key={i}
            style={{
              flexDirection: "row",
              gap: 10,
              marginRight: 10,
              alignItems: "center",
              borderWidth: 0.2,
              backgroundColor: "#fff",
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: 6,
            }}
          >
            <View>{item.icon}</View>
            <CustomText style={{ fontSize: 12, fontWeight: "300" }}>
              {item.label}
            </CustomText>
          </View>
        ))}
      </ScrollView>

      <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
        {thirdData.map((item, i) => (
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
            <CustomText>{item.label}</CustomText>
          </View>
        ))}
      </View>

      <ClubMapLocation />
    </>
  );
};

export default ClubInformation;

const CourtIcon = () => {
  return (
    <View
      style={{
        width: 50,
        height: 20,
        padding: 5,
        borderRadius: 5,
        backgroundColor: "#E48D58",
      }}
    >
      <CustomText style={{ textAlign: "center", color: "#fff", fontSize: 8 }}>
        Sljaka
      </CustomText>
    </View>
  );
};
