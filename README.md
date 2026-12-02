# Frost Launcher

A Christmas-themed Minecraft launcher built with Electron, React, TypeScript and CSS.
Sign-in uses official Microsoft/Xbox authentication (via `msmc`); passwords are never seen or stored.
Only an encrypted refresh token is kept locally. A Minecraft: Java Edition licence is required to play.

## Requirements
- Node.js 18+ and npm
- Java installed (Java 21 for the newest Minecraft versions)

## Run in development
```
npm install
npm run dev
```

## Build the Windows .exe
Run this on Windows:
```
npm install
npm run dist
```
The installer (`Frost Launcher Setup x.y.z.exe`) and a portable `.exe` land in `release/`.
To add your own app icon, put `build/icon.ico` in the project and add `"icon": "build/icon.ico"` under `build.win` in package.json.

## Customize
- `src/data.ts`: Discord invite, news cards and featured servers (sample entries)
- `src/styles.css`: colors and effects (CSS variables at the top)
- `electron/main.ts`: launching, accounts, mods and packs
