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
import { loginStyles } from "../../styles/appStyle";
import { LoginForm } from "../../types/auth";
import { isValidEmail, isValidPassword } from "../../utils/validators";

type Props = StackScreenProps<AuthStackParamList, "Login">;

export const LoginScreen = ({ navigation }: Props) => {
  const { login } = useContext(AuthContext);

  const [loginForm, setLoginForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleInputChange = (field: keyof LoginForm, value: string): void => {
    setLoginForm({
      ...loginForm,
      [field]: value,
    });
  };

  const validate = (): boolean => {
    let isValid = true;

    setEmailError("");
    setPasswordError("");

    if (!loginForm.email.trim()) {
      setEmailError("El correo es obligatorio");
      isValid = false;
    } else if (!isValidEmail(loginForm.email)) {
      setEmailError("Ingrese un correo válido");
      isValid = false;
    }

    if (!loginForm.password.trim()) {
      setPasswordError("La contraseña es obligatoria");
      isValid = false;
    } else if (!isValidPassword(loginForm.password)) {
      setPasswordError("La contraseña debe tener mínimo 6 caracteres");
      isValid = false;
    }

    return isValid;
  };

  const handleLogin = async (): Promise<void> => {
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);

      await login(loginForm.email, loginForm.password);
    } catch (error) {
      console.log("Error al iniciar sesión:", error);
      Alert.alert(
        "Error",
        "No se pudo iniciar sesión. Verifica tu correo y contraseña.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={loginStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={loginStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={loginStyles.header}>
          <Text style={loginStyles.title}>RickMortyApp</Text>
          <Text style={loginStyles.subtitle}>
            Inicia sesión para explorar personajes
          </Text>
        </View>

        <View style={loginStyles.form}>
          <Input
            label="Correo electrónico"
            placeholder="ejemplo@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={loginForm.email}
            onChangeText={(value) => handleInputChange("email", value)}
            error={emailError}
          />

          <Input
            label="Contraseña"
            placeholder="Ingresa tu contraseña"
            value={loginForm.password}
            onChangeText={(value) => handleInputChange("password", value)}
            error={passwordError}
            isPassword
          />

          <Button
            title="Iniciar sesión"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
          />

          <Button
            title="Crear una cuenta"
            onPress={() => navigation.navigate("Register")}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
