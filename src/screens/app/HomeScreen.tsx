import { StackScreenProps } from "@react-navigation/stack";
import React, { useCallback, useContext, useEffect, useState } from "react";
import { Alert, FlatList, Text, TextInput, View } from "react-native";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { AuthContext } from "../../context/AuthContext";
import { AppStackParamList } from "../../navigation/typeNavigation";
import {
    getCharacters,
    searchCharactersByName,
} from "../../services/characterService";
import { homeStyles } from "../../styles/appStyle";
import { Character } from "../../types/character";

type Props = StackScreenProps<AppStackParamList, "Home">;

export const HomeScreen = ({ navigation }: Props) => {
  const { user, logout } = useContext(AuthContext);

  const [characters, setCharacters] = useState<Character[]>([]);
  const [searchText, setSearchText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const loadCharacters = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const data = await getCharacters();
      setCharacters(data);
    } catch (error) {
      console.log("Error al cargar personajes:", error);
      setError("No se pudieron cargar los personajes.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = async (text: string): Promise<void> => {
    setSearchText(text);

    try {
      setLoading(true);
      setError("");

      if (text.trim().length === 0) {
        const data = await getCharacters();
        setCharacters(data);
      } else {
        const data = await searchCharactersByName(text);
        setCharacters(data);
      }
    } catch (error) {
      console.log("Error al buscar personajes:", error);
      setCharacters([]);
      setError("");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async (): Promise<void> => {
    try {
      await logout();
    } catch (error) {
      console.log("Error al cerrar sesión:", error);
      Alert.alert("Error", "No se pudo cerrar sesión.");
    }
  };

  useEffect(() => {
    loadCharacters();
  }, [loadCharacters]);

  if (loading && characters.length === 0) {
    return <LoadingSpinner message="Cargando personajes..." />;
  }

  return (
    <View style={homeStyles.container}>
      <View style={homeStyles.header}>
        <View style={homeStyles.headerText}>
          <Text style={homeStyles.title}>RickMortyApp</Text>
          <Text style={homeStyles.subtitle}>Usuario: {user?.email}</Text>
        </View>

        <Button
          title="Salir"
          onPress={handleLogout}
          variant="secondary"
          style={homeStyles.logoutButton}
        />
      </View>

      <TextInput
        style={homeStyles.searchInput}
        placeholder="Buscar personaje..."
        placeholderTextColor="#A7B3D1"
        value={searchText}
        onChangeText={handleSearch}
      />

      {error ? (
        <View style={homeStyles.messageContainer}>
          <Text style={homeStyles.errorText}>{error}</Text>
          <Button title="Reintentar" onPress={loadCharacters} />
        </View>
      ) : null}

      {!loading && characters.length === 0 && !error ? (
        <View style={homeStyles.messageContainer}>
          <Text style={homeStyles.emptyText}>
            No se encontraron personajes.
          </Text>
        </View>
      ) : null}

      <FlatList
        data={characters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card
            character={item}
            onPress={() =>
              navigation.navigate("Detail", {
                characterId: item.id,
                name: item.name,
              })
            }
          />
        )}
        contentContainerStyle={homeStyles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
