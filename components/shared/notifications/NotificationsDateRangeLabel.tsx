import { View } from "react-native";
import CustomText from "../CustomText";

const NotificationsDateRangeLabel = ({ title }: { title: string }) => {
  return (
    <View style={{ paddingHorizontal: 20, paddingVertical: 10 }}>
      <CustomText weight="bold" style={{ color: "#7a7a7a" }}>
        {title}
      </CustomText>
    </View>
  );
};

export default NotificationsDateRangeLabel;
