# RickMortyApp

Aplicación móvil desarrollada con React Native, Expo y TypeScript.  
El proyecto integra autenticación con Firebase, consumo de la API pública de Rick and Morty mediante Axios, navegación entre pantallas, búsqueda de personajes y visualización de imágenes.

## Integrantes

- María Fernanda
- Mario

## Objetivo del proyecto

Desarrollar una aplicación móvil que permita al usuario registrarse, iniciar sesión, explorar personajes de Rick and Morty, buscar personajes por nombre y visualizar el detalle completo de cada personaje.

## Tecnologías utilizadas

- React Native
- Expo
- TypeScript
- Firebase Authentication
- AsyncStorage
- Axios
- React Navigation
- Rick and Morty API

## Funcionalidades principales

- Registro de usuario con correo y contraseña.
- Inicio de sesión con Firebase Authentication.
- Cierre de sesión.
- Persistencia de sesión con AsyncStorage.
- Consumo de API pública usando Axios.
- Instancia centralizada de Axios con baseURL, timeout e interceptores.
- Listado de personajes.
- Búsqueda de personajes por nombre.
- Visualización de imágenes en la lista.
- Pantalla de detalle con imagen grande e información del personaje.

## API utilizada

Rick and Morty API:

https://rickandmortyapi.com/api

Endpoints principales utilizados:

```txt
GET https://rickandmortyapi.com/api/character
GET https://rickandmortyapi.com/api/character/?name=rick
GET https://rickandmortyapi.com/api/character/1
```
