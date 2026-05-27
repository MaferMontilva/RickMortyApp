import React from "react";
import {
    ActivityIndicator,
    Text,
    TouchableOpacity,
    TouchableOpacityProps,
} from "react-native";
import { buttonStyles, colors } from "../../styles/appStyle";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary";
}

const getBackgroundColor = (variant: "primary" | "secondary") => {
  if (variant === "secondary") {
    return "transparent";
  }

  return colors.portalGreen;
};

const getTextColor = (variant: "primary" | "secondary") => {
  if (variant === "secondary") {
    return colors.portalBlue;
  }

  return colors.background;
};

const getBorderColor = (variant: "primary" | "secondary") => {
  if (variant === "secondary") {
    return colors.portalBlue;
  }

  return colors.portalGreen;
};

export const Button = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
  ...props
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      style={[
        buttonStyles.button,
        {
          backgroundColor: getBackgroundColor(variant),
          borderColor: getBorderColor(variant),
        },
        isDisabled && buttonStyles.disabledButton,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "secondary" ? colors.portalBlue : colors.background
          }
        />
      ) : (
        <Text
          style={[
            buttonStyles.buttonText,
            {
              color: getTextColor(variant),
            },
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};
