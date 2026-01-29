# Ionic Weather App

Aplicación del tiempo desarrollada con Ionic y Angular, siguiendo principios de Atomic Design y estética iOS (Glassmorphism).

## Requisitos

- Node.js
- Ionic CLI (`npm install -g @ionic/cli`)

## Configuración

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. La API Key de OpenWeatherMap está configurada en `src/environments/environment.ts`.

## Ejecución

```bash
ionic serve
```

## Estructura del Proyecto (Atomic Design)

- **Atoms**: `src/app/components/atoms` (Iconos, Badges)
- **Molecules**: `src/app/components/molecules` (Buscador, Filas de datos)
- **Organisms**: `src/app/components/organisms` (Tarjetas de tiempo, Listas de predicción)
- **Pages**: `src/app/home` (Lógica principal)

## Funcionalidades

- Búsqueda de ciudad con OpenWeather Geocoding API.
- Geolocalización automática.
- Predicción detallada (Tiempo actual + 5 días).
- Internacionalización (Español/Inglés).

## Diseño

El diseño previo se encuentra en `design/mockup.png`.
