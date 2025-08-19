import { Ionicons } from "@expo/vector-icons";
import { Dimensions, View } from "react-native";
import CustomText from "../CustomText";

const height = Dimensions.get("screen").height;
const NoReservations = () => {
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
        <Ionicons name="bookmarks" size={120} color="#B3B1D4" />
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
          Nemate istoriju rezervacije
        </CustomText>
        <CustomText
          weight="light"
          style={{ textAlign: "center", fontSize: 12 }}
        >
          Trenutno nemate istoriju mečeva. Zakažite termine za istoriju
          rezervacija.
        </CustomText>
      </View>
    </View>
  );
};

export default NoReservations;
