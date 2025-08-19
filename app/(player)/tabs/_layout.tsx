import { Feather, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function PlayerTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Istražite",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "tennisball" : "tennisball-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />

      {/* <Tabs.Screen
        name="inbox"
        options={{
          title: "Inbox",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons
              name={
                focused ? "message-processing" : "message-processing-outline"
              }
              size={size}
              color={color}
            />
          ),
        }}
      /> */}

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <Feather
              name={focused ? "user" : "user"}
              // Nažalost, AntDesign nema punu varijantu "user" ikone,
              // ali možeš promeniti npr. veličinu, težinu ili preći na drugi set ikona
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
