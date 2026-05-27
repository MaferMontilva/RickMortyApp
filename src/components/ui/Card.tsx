import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { cardStyles, colors } from "../../styles/appStyle";
import { Character } from "../../types/character";

interface CardProps {
  character: Character;
  onPress: () => void;
}

export const Card = ({ character, onPress }: CardProps) => {
  const [imageError, setImageError] = useState<boolean>(false);

  const getStatusColor = (): string => {
    if (character.status === "Alive") return colors.portalGreen;
    if (character.status === "Dead") return colors.danger;
    return colors.warning;
  };

  return (
    <TouchableOpacity
      style={cardStyles.card}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Image
        source={
          imageError
            ? {
                uri: "https://rickandmortyapi.com/api/character/avatar/19.jpeg",
              }
            : { uri: character.image }
        }
        style={cardStyles.image}
        onError={() => setImageError(true)}
      />

      <View style={cardStyles.content}>
        <Text style={cardStyles.name} numberOfLines={1}>
          {character.name}
        </Text>

        <Text style={cardStyles.info} numberOfLines={1}>
          Especie: {character.species}
        </Text>

        <Text style={cardStyles.info} numberOfLines={1}>
          Género: {character.gender}
        </Text>

        <View style={[cardStyles.badge, { backgroundColor: getStatusColor() }]}>
          <Text style={cardStyles.badgeText}>{character.status}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
