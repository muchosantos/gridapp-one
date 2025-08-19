import { Pressable, ScrollView, View } from "react-native";
import CustomText from "../CustomText";

type ClubCourtsProps = {
    courts: {
      id: string;
      name: string;
    }[];
    selectedCourt: string;
    setSelectedCourt: React.Dispatch<React.SetStateAction<string>>;
  };
  
  const ClubCourts = ({
    courts,
    selectedCourt,
    setSelectedCourt,
  }: ClubCourtsProps) => {
    const handleSelect = (courtId: string) => {
      setSelectedCourt(courtId);
    };
  
    return (
      <View
        style={{ borderBottomWidth: 1, borderColor: "#ccc", marginVertical: 10 }}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {courts.map((court) => {
            const isSelected = court.id === selectedCourt;
            return (
              <Pressable
                key={court.id}
                onPress={() => handleSelect(court.id)}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  borderBottomWidth: 1,
                  borderColor: isSelected ? "#05003F" : "transparent",
                }}
              >
                <CustomText
                  style={{
                    fontSize: 14,
                    color: isSelected ? "#05003F" : "#cecece",
                  }}
                >
                  {court.name}
                </CustomText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    );
  };
  

  export default ClubCourts