import { NavigationContainer } from "@react-navigation/native";
import React, { useContext } from "react";
import { LoadingSpinner } from "../components/common/LoadingSpinner";
import { AuthContext } from "../context/AuthContext";
import AppStack from "./AppStack";
import AuthStack from "./AuthStack";

export const StackNavigator = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <LoadingSpinner message="Cargando sesión..." />;
  }

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};
