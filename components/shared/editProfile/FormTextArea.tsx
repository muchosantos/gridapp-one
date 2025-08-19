import { TextInput, TextInputProps, View } from "react-native";
import CustomText from "../CustomText";

interface FormTextAreaProps extends TextInputProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
  }
  
  const FormTextArea: React.FC<FormTextAreaProps> = ({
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
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          placeholder={label}
          style={{ minHeight: 100, fontFamily: "NunitoRegular" }}
          value={value}
          onChangeText={onChangeText}
          {...rest}
        />
      </View>
    );
  };

  export default FormTextArea