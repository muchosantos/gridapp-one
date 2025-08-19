import CustomText from "@/components/shared/CustomText";
import { View } from "react-native";

const CourtIcon = () => {
  return (
    <View
      style={{
        width: 50,
        height: 30,
        padding: 5,
        borderRadius: 5,
        backgroundColor: "#E48D58",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CustomText style={{ textAlign: "center", color: "#fff", fontSize: 10 }}>
        Sljaka
      </CustomText>
    </View>
  );
};

export default CourtIcon;
