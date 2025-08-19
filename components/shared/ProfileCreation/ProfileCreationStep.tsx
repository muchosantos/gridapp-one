import { setCreateProfile } from "@/store/createProfilSlice";
import { RootState } from "@/store/store";
import { useUser } from "@clerk/clerk-expo";
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import BasicButton from "../BasicButton";
import PCFormInputMain from "./PCFormInputMain";
import PCHeading from "./PCHeading";
import PCSelectInput from "./PCSelectInput";
import PCSubheading from "./PCSubheading";

interface Steps {
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

const ProfileCreationStep = ({ setStep }: Steps) => {
  const profile = useSelector((state: RootState) => state.createProfile);

  const { user } = useUser();
  const [name, setName] = useState(profile.full_name?.split(" ")[0] || "");
  const [surname, setSurname] = useState(
    profile.full_name?.split(" ")[1] || ""
  );
  const [selectedGender, setSelectedGender] = useState<
    "Muški" | "Ženski" | null
  >((profile.gender as "Muški" | "Ženski") ?? null);

  const [day, setDay] = useState(profile.dob?.split(".")[0] || "");
  const [month, setMonth] = useState(profile.dob?.split(".")[1] || "");
  const [year, setYear] = useState(profile.dob?.split(".")[2] || "");
  const [height, setHeight] = useState(profile.height || "");

  const dispatch = useDispatch();

  const isAnyFieldEmpty = () => {
    return (
      !name.trim() ||
      !surname.trim() ||
      !selectedGender ||
      !day.trim() ||
      !month.trim() ||
      !year.trim() ||
      !height.trim() 
    );
  };

  const addToState = () => {
    const playerProfilePart = {
      id: user!.id,
      email: user!.emailAddresses[0].emailAddress,
      full_name: `${name.trim()} ${surname.trim()}`,
      gender: selectedGender ?? undefined,
      dob: `${day.trim()}.${month.trim()}.${year.trim()}`,
      height,
      profile_image: user!.imageUrl,
      location: 'Svilajnac, Srbija'
    };

    dispatch(setCreateProfile(playerProfilePart));
    setStep(1);
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 30 }}
      style={{ paddingHorizontal: 20 }}
    >
      <PCHeading title="Lične informacije" />

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Ime i prezime" />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCFormInputMain label="Ime" value={name} onChangeText={setName} />

          <PCFormInputMain
            label="Prezime"
            value={surname}
            onChangeText={setSurname}
          />
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Pol" />

        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCSelectInput
            icon={(color) => (
              <FontAwesome name="male" size={24} color={color} />
            )}
            title="Muški"
            isSelected={selectedGender === "Muški"}
            onPress={() => setSelectedGender("Muški")}
          />
          <PCSelectInput
            icon={(color) => (
              <FontAwesome name="female" size={24} color={color} />
            )}
            title="Ženski"
            isSelected={selectedGender === "Ženski"}
            onPress={() => setSelectedGender("Ženski")}
          />
        </View>

        <View style={{ marginTop: 20 }}></View>
      </View>

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Datum rodjenja" />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCFormInputMain label="Dan" value={day} onChangeText={setDay} />

          <PCFormInputMain
            label="Mesec"
            value={month}
            onChangeText={setMonth}
          />

          <PCFormInputMain label="Godina" value={year} onChangeText={setYear} />
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Lokacija" />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCSelectInput
            icon={(color) => (
              <FontAwesome6 name="location-dot" size={24} color="#05003F" />
            )}
            title="Svilajnac, Srbija"
            isSelected={true}
            onPress={() => console.log("")}
          />
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <PCSubheading title="Visina" />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <PCFormInputMain
            label="Visina (cm)"
            value={height}
            onChangeText={setHeight}
            width={"small"}
          />
        </View>
      </View>

      {/* <View style={{ marginTop: 20, marginBottom: 30 }}>
        <PCSubheading title="Postavite profilnu sliku" />
        <View>
          <PCSelectProfileImage imageUri={imageUri} setImageUri={setImageUri} />
        </View>
      </View> */}

      {!isAnyFieldEmpty() && (
        <BasicButton
          title="Dalje"
          color={"#000"}
          onPress={() => addToState()}
        />
      )}
    </ScrollView>
  );
};

export default ProfileCreationStep;
