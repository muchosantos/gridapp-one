import { DateSelectorProps } from "@/types";
import { SimpleLineIcons } from "@expo/vector-icons";
import { addDays, format } from "date-fns";
import { srLatn } from "date-fns/locale";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, FlatList, Pressable, View } from "react-native";
import CustomText from "../CustomText";

const ClubDateSelector = ({
    selectedDate,
    onSelect,
    setToggle,
    toggle,
  }: DateSelectorProps) => {
    // mozda i globalna variabal
    const DAYS_SHOWN = 7;
    const [days, setDays] = useState<Date[]>([]);
  
    useEffect(() => {
      const today = new Date();
      const range = Array.from({ length: DAYS_SHOWN }, (_, i) =>
        addDays(today, i)
      );
      setDays(range);
    }, []);
  
    const rotation = useRef(new Animated.Value(0)).current;
  
    useEffect(() => {
      Animated.timing(rotation, {
        toValue: toggle ? 1 : 0,
        duration: 200,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start();
    }, [toggle, rotation]);
  
    const rotateInterpolate = rotation.interpolate({
      inputRange: [0, 1],
      outputRange: ["0deg", "180deg"],
    });
  
    return (
      <>
        {/* Title & Subtitle */}
        <View
          style={{
            marginTop: 20,
            marginBottom: 10,
            paddingHorizontal: 20,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Pressable onPress={() => setToggle(!toggle)}>
            <CustomText
              weight="bold"
              style={{
                fontSize: 22,
                marginBottom: 5,
                letterSpacing: -0.5,
                color: "#05003F",
              }}
            >
              Termini
            </CustomText>
            <CustomText weight="light" style={{ fontSize: 12, color: "#05003F" }}>
              Termini se ne mogu rezervisati više od 7 dana unapred.
            </CustomText>
          </Pressable>
  
          <Pressable onPress={() => setToggle(!toggle)}>
            {/* Togggle */}
            <Animated.View style={{ transform: [{ rotate: rotateInterpolate }] }}>
              <SimpleLineIcons name="arrow-down" size={20} color="black" />
            </Animated.View>
          </Pressable>
        </View>
  
        {/* Date selectors */}
        {toggle && (
          <FlatList
            data={days}
            horizontal
            keyExtractor={(item) => item.toISOString()}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16 }}
            renderItem={({ item }) => {
              const isSelected = format(item, "yyyy-MM-dd") === selectedDate;
              return (
                <Pressable
                  onPress={() => onSelect(format(item, "yyyy-MM-dd"))}
                  style={{ alignItems: "center", marginRight: 20 }}
                >
                  <CustomText style={{ fontSize: 12, color: "#05003F" }}>
                    {format(item, "EEE", { locale: srLatn }).toUpperCase()}
                  </CustomText>
                  <View
                    style={{
                      marginVertical: 8,
                      width: 40,
                      height: 40,
                      borderRadius: 500,
                      backgroundColor: isSelected ? "#3053D7" : "white",
                      justifyContent: "center",
                      alignItems: "center",
                      borderWidth: 0.5,
                      borderColor: isSelected ? "#3053D7" : "#cecece",
                    }}
                  >
                    <CustomText
                      weight="bold"
                      style={{
                        color: isSelected ? "white" : "#05003F",
                        fontSize: 12,
                      }}
                    >
                      {format(item, "d")}
                    </CustomText>
                  </View>
                  <CustomText
                    style={{
                      fontSize: 14,
                      textTransform: "capitalize",
                      color: "#05003F",
                    }}
                  >
                    {format(item, "LLL", { locale: srLatn })}
                  </CustomText>
                </Pressable>
              );
            }}
          />
        )}
      </>
    );
  };


  export default ClubDateSelector