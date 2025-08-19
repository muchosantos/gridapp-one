import { MaterialIcons } from "@expo/vector-icons";
import { Pressable, View } from "react-native";
import CustomText from "../CustomText";

export interface SecondaryBoxProps {
  IconComponent: React.ReactNode;
  title: string;
  onPress?: () => void;
}

const SecondaryBox: React.FC<SecondaryBoxProps> = ({
  IconComponent,
  title,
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
            <CustomText style={{ fontSize: 16 }}>{title}</CustomText>
          </View>
        </View>
        <MaterialIcons name="navigate-next" size={30} color="black" />
      </View>
    </Pressable>
  );
};


export default SecondaryBox