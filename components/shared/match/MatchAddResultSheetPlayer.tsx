import { shortenName } from "@/helpers/reusable";
import { Image, View } from "react-native";
import CustomText from "../CustomText";

interface AddResultSheetPlayerProps {
  name: string | null;
  image: string;
}
const MatchAddResultSheetPlayer = ({
  name,
  image,
}: AddResultSheetPlayerProps) => {
  return (
    <View>
      <Image
        style={{
          width: 100,
          height: 100,
          borderRadius: 100,
          backgroundColor: "#cecece",
        }}
        source={{ uri: image }}
      />
      <View
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CustomText
          style={{
            color: "#000",
            marginTop: 20,
            marginBottom: 10,
            fontSize: 18,
          }}
          weight="bold"
        >
          {shortenName(name)}
        </CustomText>
      </View>
    </View>
  );
};

export default MatchAddResultSheetPlayer;
