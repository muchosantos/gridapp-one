import { TextInput, TextInputProps, View } from "react-native";
import CustomText from "../CustomText";

interface FormInputMainProps extends TextInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
}

const FormInputMain: React.FC<FormInputMainProps> = ({
  label,
  value,
  onChangeText,
  ...rest
}) => {
  return (
    <View
      style={{
        backgroundColor: "#e5e5e5",
        padding: 10,
        borderRadius: 10,
        marginVertical: 10,
        paddingVertical: 16,
      }}
    >
      <CustomText style={{ fontSize: 8, fontWeight: "200", marginBottom: 5 }}>
        {label}
      </CustomText>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor="#7a7a7a"
        {...rest}
      />
    </View>
  );
};

export default FormInputMain