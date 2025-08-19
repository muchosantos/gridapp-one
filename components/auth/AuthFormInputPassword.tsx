import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import CustomText from "../shared/CustomText";

interface AuthFormInputPasswordProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  border?: boolean;
  error?: string;
  showReset?: boolean;
}

const AuthFormInputPassword: React.FC<AuthFormInputPasswordProps> = ({
  label,
  value,
  onChangeText,
  border,
  error,
  showReset,
  ...rest
}) => {
  const [secure, setSecure] = useState(true);

  return (
    <View>
      <CustomText style={{ marginBottom: 10, color: "#05003F" }}>
        {label}
      </CustomText>
      <View
        style={{
          backgroundColor: "#e5e5e5",
          flexDirection: "row",
          alignItems: "center",
          borderRadius: 10,
          borderWidth: 1,
          borderColor: error ? "red" : "transparent",
        }}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={label}
          placeholderTextColor="#7a7a7a"
          secureTextEntry={secure}
          style={{
            flex: 1,
            padding: 10,
            paddingVertical: 16,
          }}
          {...rest}
        />
        <Pressable
          style={{ paddingHorizontal: 10 }}
          onPress={() => setSecure(!secure)}
        >
          <Ionicons name={secure ? "eye-off" : "eye"} size={20} color="#111" />
        </Pressable>
      </View>

      {/* uslovi / conditions */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <View>
          {error && (
            <CustomText
              style={{
                color: "red",
                fontSize: 8,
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
                alignSelf: "flex-end",
              }}
            >
              {""}
            </CustomText>
          )}
        </View>

        {showReset && (
          <Pressable onPress={() => console.log("/(auth)/reset-password")}>
            <CustomText
              weight="bold"
              style={{
                color: "#2F52D5",
                fontSize: 12,
              }}
            >
              Zaboravljena lozinka?
            </CustomText>
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default AuthFormInputPassword;
