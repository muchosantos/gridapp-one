import { View } from "react-native";
import CustomText from "../CustomText";

interface AccountMenuHeaderProps {
  name: string;
}
// ovaj name dolazi posle iz redux-a
const AccountMenuHeader = ({ name }: AccountMenuHeaderProps) => {
  return (
    <View style={{}}>
      <CustomText
        weight="bold"
        style={{ letterSpacing: -1, fontSize: 24, marginBottom: 5 }}
      >
        {name}
      </CustomText>
      <CustomText style={{ fontSize: 18 }}>Premium account</CustomText>
    </View>
  );
};

export default AccountMenuHeader;
