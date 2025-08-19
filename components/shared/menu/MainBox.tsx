import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import CustomText from "../CustomText";

export interface MainBoxProps {
  IconComponent: React.ReactNode;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

const MainBox: React.FC<MainBoxProps> = ({
  IconComponent,
  title,
  subtitle,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {IconComponent}
          <View style={{ marginLeft: 10 }}>
            <CustomText style={{ fontSize: 16, marginBottom: 5 }}>
              {title}
            </CustomText>
            <CustomText style={{ fontSize: 10, fontWeight: 200 }}>
              {subtitle}
            </CustomText>
          </View>
        </View>
        <MaterialIcons name="navigate-next" size={30} color="black" />
      </View>
    </Pressable>
  );
};

export default MainBox