# Pokédex App

A mobile Pokédex application built with React Native and Expo. Browse through Pokémon, view their stats, and keep track of your favourites.

## Screenshots

### Home Screen
The home screen displays a scrollable list of Pokémon fetched from the [PokéAPI](https://pokeapi.co/). Each card shows the Pokémon's artwork, name, and Pokédex number. Tap the heart icon to mark a Pokémon as a favourite.

<p align="center">
  <img src="assets/screenshots/home.JPEG" width="300" alt="Home screen showing the Pokémon list" />
</p>

### Drawer Navigation
A side drawer gives quick access to different sections of the app — the main Pokédex, settings, help, and logout.

<p align="center">
  <img src="assets/screenshots/tabs.JPEG" width="300" alt="Drawer navigation menu" />
</p>

### Pokémon Details
Tapping on any Pokémon card opens a detail view with the Pokémon's official artwork, type badges, weight, and height. The header colour changes based on the Pokémon's primary type.

<p align="center">
  <img src="assets/screenshots/details.JPEG" width="300" alt="Pokémon detail screen" />
</p>

### About
The about screen shows basic information about the app.

<p align="center">
  <img src="assets/screenshots/about.JPEG" width="300" alt="About screen" />
</p>

## Features

- Browse the first 20 Pokémon with images and names
- View detailed info for each Pokémon (types, weight, height)
- Mark Pokémon as favourites with the heart icon
- Drawer navigation to access settings, help, and about
- Tab-based navigation on the home screen (Pokédex and About)
- Dynamic header colours based on Pokémon type

## Tech Stack

- **React Native** with Expo SDK 57
- **Expo Router** for file-based navigation (drawer + tabs + stack)
- **PokéAPI** as the data source
- **TypeScript** for type safety

## Getting Started

1. Clone the repo and install dependencies:

```bash
git clone <repo-url>
cd Assignment-4
npm install
```

2. Start the development server:

```bash
npx expo start
```

3. Scan the QR code with Expo Go on your phone, or press `a` for Android emulator / `i` for iOS simulator.

## Project Structure

```
src/
├── app/
│   ├── _layout.tsx               # Root stack navigator
│   ├── index.tsx                 # Entry redirect to home
│   ├── pokemon/
│   │   └── [id].tsx              # Pokémon detail screen
│   └── (drawer)/
│       ├── _layout.tsx           # Drawer navigator
│       ├── settings.tsx          # Settings screen
│       ├── help.tsx              # Help & support
│       ├── logout.tsx            # Logout screen
│       └── (tabs)/
│           ├── _layout.tsx       # Tab navigator
│           ├── index.tsx         # Pokédex list (home)
│           └── about.tsx         # About screen
└── components/
    └── PokemonCard.tsx           # Reusable Pokémon card
```

## API

This project uses the free [PokéAPI](https://pokeapi.co/) — no API key required.

## License

This project is for educational purposes.
