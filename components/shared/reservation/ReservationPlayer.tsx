import { ReactNode } from "react";
import { Image, Pressable, View } from "react-native";
import CustomText from "../CustomText";
import ScoreBox from "../ScoreBox";
import ReservationTitle from "./ReservationTitle";

interface ReservationPlayerProps {
  icon: ReactNode;
  name?: string;
  onPress: () => void;
  title: string;
  border: boolean;
  image?: string;
  showIcon:boolean;
  score: number
}

const ReservationPlayer: React.FC<ReservationPlayerProps> = ({
  icon,
  onPress,
  name,
  title,
  border,
  image,
  showIcon,
  score
}) => {
  return (
    <View
      style={{
        borderBottomColor: "#cecece",
        borderBottomWidth: border ? 1 : 0,
        paddingVertical: title ? 20 : 5,
      }}
    >
      {title && <ReservationTitle title={title} />}

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 20,
          marginBottom: 10,
        }}
      >
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <Image
            source={{ uri: image }}
            style={{
              width: 57,
              height: 57,
              backgroundColor: "#cecece", // možeš i ukloniti ako slika uvek postoji
              borderRadius: 100,
            }}
          />
          <View>
            <CustomText
              weight="bold"
              style={{ fontSize: 18, letterSpacing: -0.8, marginBottom: 5 }}
            >
              {name}
            </CustomText>
            <ScoreBox score={score} />
          </View>
        </View>

        {showIcon && <Pressable onPress={onPress}>{icon}</Pressable>}
      </View>
    </View>
  );
};

export default ReservationPlayer;
