import { TextInput, TextInputProps, View } from "react-native";
import CustomText from "../shared/CustomText";

interface AuthFormInputMainProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  border?: string;
  error?: string;
}

const AuthFormInputMain: React.FC<AuthFormInputMainProps> = ({
  label,
  value,
  onChangeText,
  border,
  error,
  ...rest
}) => {
  return (
    <View>
      <CustomText style={{ marginBottom: 10, color: "#05003F" }}>
        {label}
      </CustomText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor="#7a7a7a"
        {...rest}
        style={{
          padding: 10,
          borderRadius: 10,
          paddingVertical: 16,
          backgroundColor: "#e5e5e5",
          color: "#05003F",
          borderWidth: 1,
          borderColor: error ? "red" : "transparent",
        }}
      />
      <View style={{ marginTop: 10 }}>
        {error && (
          <CustomText
            style={{
              color: "red",
              fontSize: 8,
              alignSelf: "flex-start",
            }}
          >
            {error}
          </CustomText>
        )}

        {!error && (
          <CustomText
            style={{
              color: "red",
              fontSize: 8,
              alignSelf: "flex-start",
            }}
          >
            {""}
          </CustomText>
        )}
      </View>
    </View>
  );
};

export default AuthFormInputMain;
