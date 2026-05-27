import { Character, CharacterApiResponse } from "../types/character";
import { apiClient } from "./apiClient";

export const getCharacters = async (): Promise<Character[]> => {
  const response = await apiClient.get<CharacterApiResponse>("/character");
  return response.data.results;
};

export const searchCharactersByName = async (
  name: string,
): Promise<Character[]> => {
  const response = await apiClient.get<CharacterApiResponse>("/character", {
    params: {
      name,
    },
  });

  return response.data.results;
};

export const getCharacterById = async (id: number): Promise<Character> => {
  const response = await apiClient.get<Character>(`/character/${id}`);
  return response.data;
};
