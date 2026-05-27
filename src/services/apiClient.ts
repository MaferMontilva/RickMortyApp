import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
  timeout: 10000,
});

apiClient.interceptors.request.use(
  (config) => {
    console.log("Enviando petición a:", config.url);
    return config;
  },
  (error) => {
    console.log("Error en la petición:", error);
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => {
    console.log("Respuesta recibida:", response.status);
    return response;
  },
  (error) => {
    console.log("Error en la respuesta:", error.message);
    return Promise.reject(error);
  },
);
