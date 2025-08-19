import { AntDesign, Entypo } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { Alert, Image, Pressable, View } from "react-native";

interface ImageProps {
  imageUri: string | null;
  setImageUri: React.Dispatch<React.SetStateAction<string | null>>;
}

const PCSelectProfileImage = ({ imageUri, setImageUri }: ImageProps) => {
  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Dozvola odbijena", "Potrebna je dozvola za galeriju.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
      allowsEditing: true,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const removeImage = () => {
    setImageUri(null);
  };

  return (
    <View style={{ marginTop: 20 }}>
      <Pressable
        onPress={pickImage}
        style={{
          width: 100,
          height: 100,
          borderRadius: 1000,
          backgroundColor: "#cecece",
          position: "relative",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {imageUri && (
          <Image
            source={{ uri: imageUri }}
            style={{ width: "100%", height: "100%", borderRadius: 1000 }}
          />
        )}

        {/* Uvek prikazujemo dugme u donjem desnom uglu, ali zavisno od stanja menjamo ikonu */}
        <Pressable
          onPress={imageUri ? removeImage : pickImage}
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            backgroundColor: imageUri ? "#ff3b30" : "#4cd964",
            borderRadius: 999,
            padding: 4,
            borderWidth: 2,
            borderColor: "#fff",
          }}
        >
          {imageUri ? (
            <Entypo name="cross" size={16} color="white" />
          ) : (
            <AntDesign name="plus" size={16} color="white" />
          )}
        </Pressable>
      </Pressable>
    </View>
  );
};

export default PCSelectProfileImage;
