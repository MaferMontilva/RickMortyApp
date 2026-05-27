import { StatusBar } from "expo-status-bar";
import React from "react";
import "react-native-gesture-handler";
import { AuthProvider } from "./src/context/AuthContext";
import { StackNavigator } from "./src/navigation/StackNavigator";

const App = () => {
  return (
    <AuthProvider>
      <StatusBar style="light" />
      <StackNavigator />
    </AuthProvider>
  );
};

export default App;
