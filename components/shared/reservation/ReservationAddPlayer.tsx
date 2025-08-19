import { AntDesign } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import ReservationText from "./ReservationText";
import ReservationTitle from "./ReservationTitle";

interface ReservationAddPlayerProps {
  border: boolean;
  title: string;
  subtitle: string;
  onPress: () => void
}

const ReservationAddPlayer = ({
  border,
  title,
  subtitle,
  onPress
}: ReservationAddPlayerProps) => {
  const router = useRouter();
  return (
    <View
      style={{
        borderBottomColor: "#cecece",
        borderBottomWidth: border ? 1 : 0,
        paddingVertical: 20,
      }}
    >
      <ReservationTitle title={title} />

      <ReservationText title={subtitle} />

      <Pressable
        onPress={onPress}
        style={{
          flexDirection: "row",
          gap: 10,
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <AntDesign name="pluscircle" size={55} color="black" />
      </Pressable>
    </View>
  );
};

export default ReservationAddPlayer