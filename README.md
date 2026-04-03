# React Native movie project

This project is a React Native movie app.

## What was converted
- Popular movies listing screen
- Movie detail screen
- Trailer fetching by movie id
- Repository/API separation
- State management using React Context + hooks

## Setup
1. Create a fresh React Native app or copy these files into one.
2. Install dependencies:
   npm install
3. Add your TMDB API key in `src/config/api.js`
4. iOS only:
   npx pod-install ios
5. Run:
   npm start
   npm run android

## Notes
- In this React Native conversion, the key is kept in `src/config/api.js` for simplicity.
- Trailer cards open YouTube when a YouTube trailer exists.
