import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { loadingStyles } from "../../styles/appStyle";

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner = ({
  message = "Cargando...",
}: LoadingSpinnerProps) => {
  return (
    <View style={loadingStyles.container}>
      <ActivityIndicator size="large" color="#97CE4C" />
      <Text style={loadingStyles.text}>{message}</Text>
    </View>
  );
};
