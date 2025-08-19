import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import CustomText from "../CustomText";

interface FormInputPasswordProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  border?: boolean;
}

const FormInputPassword: React.FC<FormInputPasswordProps> = ({
  label,
  value,
  onChangeText,
  border,
  ...rest
}) => {
  const [secure, setSecure] = useState(true);

  return (
    <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
      <View
        style={{
          backgroundColor: "#e5e5e5",
          padding: 10,
          borderRadius: 10,
          marginVertical: 10,
          paddingVertical: 16,
          flexDirection: "row",
          alignItems: "center",
          borderWidth: border ? 0.5 : 0,
          borderColor: border ? "red" : "transparent",
        }}
      >
        <View style={{ flex: 1 }}>
          <CustomText
            style={{ fontSize: 8, fontWeight: "200", marginBottom: 5 }}
          >
            {label}
          </CustomText>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={label}
            placeholderTextColor="#7a7a7a"
            secureTextEntry={secure}
            style={{ flex: 1 }}
            {...rest}
          />
        </View>

        <Pressable onPress={() => setSecure(!secure)}>
          <Ionicons name={secure ? "eye-off" : "eye"} size={20} color="#111" />
        </Pressable>
      </View>
    </View>
  );
};

export default FormInputPassword;
