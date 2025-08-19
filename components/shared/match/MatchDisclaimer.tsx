import { View } from "react-native";
import CustomText from "../CustomText";

const MatchDisclaimer = () => {
  return (
    <View>
      <CustomText
        style={{ fontSize: 13, letterSpacing: -0.2, color: "#E70000" }}
      >
        * Pri otkazivanju gubite XP koji utiče na score. Dozovljeno je 3
        otkazivanja pre toga.
      </CustomText>
    </View>
  );
};

export default MatchDisclaimer;
