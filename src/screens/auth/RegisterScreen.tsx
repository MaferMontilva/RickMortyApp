import { StackScreenProps } from "@react-navigation/stack";
import React, { useContext, useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    View,
} from "react-native";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { AuthContext } from "../../context/AuthContext";
import { AuthStackParamList } from "../../navigation/typeNavigation";
import { registerStyles } from "../../styles/appStyle";
import { RegisterForm } from "../../types/auth";
import {
    isValidEmail,
    isValidPassword,
    passwordsMatch,
} from "../../utils/validators";

type Props = StackScreenProps<AuthStackParamList, "Register">;

export const RegisterScreen = ({ navigation }: Props) => {
  const { register } = useContext(AuthContext);

  const [registerForm, setRegisterForm] = useState<RegisterForm>({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [confirmError, setConfirmError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleInputChange = (
    field: keyof RegisterForm,
    value: string,
  ): void => {
    setRegisterForm({
      ...registerForm,
      [field]: value,
    });
  };

  const validate = (): boolean => {
    let isValid = true;

    setEmailError("");
    setPasswordError("");
    setConfirmError("");

    if (!registerForm.email.trim()) {
      setEmailError("El correo es obligatorio");
      isValid = false;
    } else if (!isValidEmail(registerForm.email)) {
      setEmailError("Ingrese un correo válido");
      isValid = false;
    }

    if (!registerForm.password.trim()) {
      setPasswordError("La contraseña es obligatoria");
      isValid = false;
    } else if (!isValidPassword(registerForm.password)) {
      setPasswordError("La contraseña debe tener mínimo 6 caracteres");
      isValid = false;
    }

    if (!registerForm.confirmPassword.trim()) {
      setConfirmError("Debe confirmar la contraseña");
      isValid = false;
    } else if (
      !passwordsMatch(registerForm.password, registerForm.confirmPassword)
    ) {
      setConfirmError("Las contraseñas no coinciden");
      isValid = false;
    }

    return isValid;
  };

  const handleRegister = async (): Promise<void> => {
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);

      await register(registerForm.email, registerForm.password);

      Alert.alert("Registro exitoso", "Tu cuenta fue creada correctamente");
    } catch (error) {
      console.log("Error al registrar:", error);
      Alert.alert(
        "Error",
        "No se pudo crear la cuenta. Verifica el correo o intenta con otro.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={registerStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={registerStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={registerStyles.header}>
          <Text style={registerStyles.title}>Crear cuenta</Text>
          <Text style={registerStyles.subtitle}>
            Regístrate para explorar personajes de Rick and Morty
          </Text>
        </View>

        <View style={registerStyles.form}>
          <Input
            label="Correo electrónico"
            placeholder="ejemplo@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={registerForm.email}
            onChangeText={(value) => handleInputChange("email", value)}
            error={emailError}
          />

          <Input
            label="Contraseña"
            placeholder="Mínimo 6 caracteres"
            value={registerForm.password}
            onChangeText={(value) => handleInputChange("password", value)}
            error={passwordError}
            isPassword
          />

          <Input
            label="Confirmar contraseña"
            placeholder="Repite tu contraseña"
            value={registerForm.confirmPassword}
            onChangeText={(value) =>
              handleInputChange("confirmPassword", value)
            }
            error={confirmError}
            isPassword
          />

          <Button
            title="Crear cuenta"
            onPress={handleRegister}
            loading={loading}
            disabled={loading}
          />

          <Button
            title="Ya tengo cuenta"
            onPress={() => navigation.replace("Login")}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
