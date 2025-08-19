import { Ionicons } from "@expo/vector-icons";
import { Dimensions, View } from "react-native";
import CustomText from "../CustomText";

const height = Dimensions.get("screen").height;

const NoNotifications = () => {
  return (
    <View
      style={{
        paddingHorizontal: 20,
        justifyContent: "center",
        alignItems: "center",
        height: height / 1.5,
      }}
    >
      <View
        style={{
          width: 120,
          height: 120,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Ionicons name="notifications" size={120} color="#B3B1D4" />
        <View
          style={{
            position: "absolute",
            top: 15,
            right: 20,
            backgroundColor: "red",
            borderRadius: 20,
            minWidth: 35,
            height: 35,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 4,
          }}
        >
          <CustomText style={{ color: "white", fontSize: 20 }}>0</CustomText>
        </View>
      </View>

      <View style={{ marginTop: 40, paddingHorizontal: 40 }}>
        <CustomText
          weight="bold"
          style={{
            fontSize: 22,
            letterSpacing: -0.8,
            textAlign: "center",
            marginBottom: 10,
            color: "#3053D7",
          }}
        >
          Nemate novih notifikacija
        </CustomText>
        <CustomText
          weight="light"
          style={{ textAlign: "center", fontSize: 12 }}
        >
          Trenutno nemate novih notifikacija. Obavestićemo vas kada budu dospele
          nove!
        </CustomText>
      </View>
    </View>
  );
};

export default NoNotifications