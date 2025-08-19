import { View } from "react-native";
import CustomText from "../CustomText";

const BoxHeader = () => {
  return (
    <View style={{ marginTop: 30 }}>
      <CustomText style={{ fontSize: 18, letterSpacing: -0.5 }}>
        Vaš nalog
      </CustomText>
    </View>
  );
};

export default BoxHeader;
