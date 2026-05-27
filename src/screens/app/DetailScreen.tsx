import { StackScreenProps } from "@react-navigation/stack";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { LoadingSpinner } from "../../components/common/LoadingSpinner";
import { Button } from "../../components/ui/Button";
import { AppStackParamList } from "../../navigation/typeNavigation";
import { getCharacterById } from "../../services/characterService";
import { detailStyles } from "../../styles/appStyle";
import { Character } from "../../types/character";

type Props = StackScreenProps<AppStackParamList, "Detail">;

export const DetailScreen = ({ route }: Props) => {
  const { characterId } = route.params;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [imageError, setImageError] = useState<boolean>(false);

  const loadCharacterDetail = async (): Promise<void> => {
    try {
      setLoading(true);
      setError("");

      const data = await getCharacterById(characterId);
      setCharacter(data);
    } catch (error) {
      console.log("Error al cargar detalle:", error);
      setError("No se pudo cargar el detalle del personaje.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCharacterDetail();
  }, []);

  if (loading) {
    return <LoadingSpinner message="Cargando detalle..." />;
  }

  if (error || !character) {
    return (
      <View style={detailStyles.container}>
        <View style={detailStyles.messageContainer}>
          <Text style={detailStyles.errorText}>{error}</Text>
          <Button title="Reintentar" onPress={loadCharacterDetail} />
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={detailStyles.container}
      contentContainerStyle={detailStyles.scrollContent}
      showsVerticalScrollIndicator={true}
    >
      <View style={detailStyles.imageContainer}>
        <Image
          source={
            imageError
              ? {
                  uri: "https://rickandmortyapi.com/api/character/avatar/19.jpeg",
                }
              : { uri: character.image }
          }
          style={detailStyles.image}
          onError={() => setImageError(true)}
        />
      </View>

      <View style={detailStyles.card}>
        <Text style={detailStyles.name}>{character.name}</Text>

        <View style={detailStyles.statusBadge}>
          <Text style={detailStyles.statusText}>{character.status}</Text>
        </View>

        <View style={detailStyles.infoRow}>
          <Text style={detailStyles.label}>Especie:</Text>
          <Text style={detailStyles.value}>{character.species}</Text>
        </View>

        <View style={detailStyles.infoRow}>
          <Text style={detailStyles.label}>Género:</Text>
          <Text style={detailStyles.value}>{character.gender}</Text>
        </View>

        <View style={detailStyles.infoRow}>
          <Text style={detailStyles.label}>Origen:</Text>
          <Text style={detailStyles.value}>{character.origin.name}</Text>
        </View>

        <View style={detailStyles.infoRow}>
          <Text style={detailStyles.label}>Ubicación:</Text>
          <Text style={detailStyles.value}>{character.location.name}</Text>
        </View>

        <View style={detailStyles.infoRow}>
          <Text style={detailStyles.label}>Tipo:</Text>
          <Text style={detailStyles.value}>
            {character.type ? character.type : "No especificado"}
          </Text>
        </View>

        <View style={detailStyles.infoRow}>
          <Text style={detailStyles.label}>Episodios:</Text>
          <Text style={detailStyles.value}>{character.episode.length}</Text>
        </View>
      </View>
    </ScrollView>
  );
};
