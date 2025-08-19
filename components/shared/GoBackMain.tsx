import { AntDesign, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, View } from "react-native";
import CustomText from "./CustomText";

interface GoBackProps {
  title: string;
  add?: boolean;
  onAdd?:() => void
}
const GoBackMain = ({ title, add, onAdd }: GoBackProps) => {
  const router = useRouter();
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
        marginTop: 10,
        paddingHorizontal: 20,
        justifyContent: "space-between",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Pressable onPress={() => router.back()} style={{ marginRight: 12 }}>
          <Ionicons name="chevron-back" size={24} color="#111" />
        </Pressable>
        <CustomText
          weight="bold"
          style={{ fontSize: 22, letterSpacing: -1, color: "#111" }}
        >
          {title}
        </CustomText>
      </View>

      {add && (
        <Pressable onPress={onAdd}>
          <AntDesign name="pluscircle" size={30} color="#000" />
        </Pressable>
      )}
    </View>
  );
};

export default GoBackMain;
