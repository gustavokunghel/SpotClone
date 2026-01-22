import { colors } from "@/styles/themes";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import Octicons from "@expo/vector-icons/Octicons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function TabsLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: colors.text,
          tabBarInactiveTintColor: colors.text2,
          tabBarLabelStyle: {
            fontSize: 11,
          },
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.background,
            marginTop: 10,
            paddingTop: 6,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Octicons name="home-fill" color={colors.text} size={24} />
            ),
          }}
        />
        <Tabs.Screen
          name="home"
          options={{
            title: "Search",
            tabBarIcon: ({ color, size }) => (
              <Feather name="search" color={colors.text} size={24} />
            ),
          }}
        />
        <Tabs.Screen
          name="about"
          options={{
            title: "Library",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="library-outline" size={24} color={colors.text} />
            ),
          }}
        />
        <Tabs.Screen
          name="about2"
          options={{
            title: "Create",
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="plus" color={colors.text} size={24} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
