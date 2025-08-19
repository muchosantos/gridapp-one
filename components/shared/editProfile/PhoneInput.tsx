import { Platform, TextInput, View } from "react-native";
import CustomText from "../CustomText";

interface PhoneInputProps {
  prefix: string;
  phoneNumber: string;
  onChangePhone: (value: string) => void;
  style?: object;
}

const PhoneInput: React.FC<PhoneInputProps> = ({
  prefix,
  phoneNumber,
  onChangePhone,
  style,
}) => {
  return (
    <View
      style={[
        {
          flexDirection: "row",
          marginVertical: 10,
          gap: 10,
        },
        style,
      ]}
    >
      <View
        style={{
          backgroundColor: "#e5e5e5",
          paddingHorizontal: 12,
          borderRadius: 10,
          justifyContent: "center",
          alignItems: "center",
          maxWidth: 80,
          paddingVertical: Platform.OS === "ios" ? 16 : 14,
        }}
      >
        <CustomText>{prefix}</CustomText>
      </View>

      <TextInput
        style={{
          flex: 1,
          backgroundColor: "#e5e5e5",
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: Platform.OS === "ios" ? 16 : 14,
          fontFamily: "NunitoRegular",
        }}
        value={phoneNumber}
        onChangeText={onChangePhone}
        keyboardType="phone-pad"
        placeholder="Unesite broj telefona"
        maxLength={15}
        returnKeyType="done"
        importantForAutofill="yes"
        textContentType="telephoneNumber"
        autoComplete="tel"
        clearButtonMode="while-editing"
      />
    </View>
  );
};

export default PhoneInput;
