import { Pressable } from "react-native";
import CustomText from "../CustomText";

interface ReservationTypeButtonProps {
  title: string;
  selected: boolean;
  onPress: () => void;
}

const ReservationTypeButton = ({
  title,
  selected,
  onPress,
}: ReservationTypeButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
        backgroundColor: selected ? "#05003F" : "#fff",
        borderWidth: .5,
        borderColor: "#05003F",
      }}
    >
      <CustomText
        weight="bold"
        style={{ fontSize: 12, color: selected ? "#fff" : "#05003F" }}
      >
        {title}
      </CustomText>
    </Pressable>
  );
};

export default ReservationTypeButton;
