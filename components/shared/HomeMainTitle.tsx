import { View } from "react-native";
import CustomText from "./CustomText";

interface HomeMainTitleProps {
  title: string;
  subtitle: string;
}
const HomeMainTitle = ({ title, subtitle }: HomeMainTitleProps) => {
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <CustomText weight="bold" style={{ fontSize: 22, letterSpacing: -0.5 }}>
        {title}
      </CustomText>
      <CustomText weight="light" style={{ fontSize: 12 }}>
        {subtitle}
      </CustomText>
    </View>
  );
};

export default HomeMainTitle;
