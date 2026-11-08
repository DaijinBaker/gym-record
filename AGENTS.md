@../AGENTS-shared.md

# gym-record

Workout logger: exercise library, routines, live session logging with
rest timer, history.

## Stack

- Expo SDK 56 (~56.0.19), React Native 0.85.3, React 19.2
- TypeScript 6
- expo-router (file routes under `app/`)
- zustand + async-storage (state home)

## Versioned docs

Expo changes fast. Before writing code against any Expo API, read the
pinned docs: https://docs.expo.dev/versions/v56.0.0/

## Commands

- typecheck: `npx tsc --noEmit`
- run on emulator (JS hot-reload): `npx expo start --android` (Metro on 8081)
- rebuild native: `npx expo run:android`

## Landmines

- `android/` is prebuild output: change native behaviour through
  `app.json` config plugins, not by hand-editing `android/`, unless the
  task is explicitly native.
