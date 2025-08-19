import { View } from "react-native";
import CustomText from "../CustomText";

const EditProfileImage = () => {
  return (
    <View
      style={{ marginTop: 20, alignItems: "center", justifyContent: "center" }}
    >
      <View
        style={{
          height: 100,
          width: 100,
          borderRadius: 500,
          backgroundColor: "#cecece",
          marginBottom: 20,
        }}
      />

      <CustomText style={{ color: "#575DFF", fontSize: 10 }} weight="bold">
        Promenite profilnu sliku
      </CustomText>
    </View>
  );
};

export default EditProfileImage;
