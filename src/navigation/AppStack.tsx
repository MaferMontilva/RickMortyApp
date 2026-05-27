import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { DetailScreen } from "../screens/app/DetailScreen";
import { HomeScreen } from "../screens/app/HomeScreen";
import { colors } from "../styles/appStyle";
import { AppStackParamList } from "./typeNavigation";

const Stack = createStackNavigator<AppStackParamList>();

const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.portalGreen,
        headerTitleStyle: {
          fontWeight: "bold",
        },
        cardStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Personajes",
        }}
      />

      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({
          title: route.params.name,
        })}
      />
    </Stack.Navigator>
  );
};

export default AppStack;
