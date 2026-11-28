# CTG CHAT GPT - React Web App

> **Developer:** Rafi Chowdhury  
> **Company:** Rafionix

A React-based Progressive Web App (PWA) wrapper for ChatGPT with CTG branding.

## Features
- 🚀 Beautiful animated splash screen with CTG logo
- 📱 Mobile-first responsive design  
- 🌙 Dark theme with neon blue accents
- ⚡ Fast loading with animated spinner
- 🔗 Falls back gracefully if iframe is blocked (browser security)
- 📲 Installable as PWA on Android/iOS

## Run Locally
```bash
npm install
npm start
```

## Build for Production
```bash
npm run build
```

## Deploy to GitHub Pages
```bash
npm install -g gh-pages
# In package.json, set "homepage": "https://<your-username>.github.io/<repo-name>"
npm run build
npx gh-pages -d build
```

## Project Structure
```
src/
  App.js              ← Root component (handles splash → chat)
  components/
    SplashScreen.js   ← Animated intro screen
    ChatFrame.js      ← ChatGPT iframe with topbar + footer
  assets/
    logo.jpg          ← CTG CHAT GPT logo
public/
  manifest.json       ← PWA manifest (installable)
  index.html
```

## Note on iframe
> ChatGPT (`chatgpt.com`) sends `X-Frame-Options: DENY` headers, which prevents embedding in iframes by browsers. The app detects this and shows a direct link to open ChatGPT in a new tab. This is a browser security restriction — not a bug in the app.
>
> **For a full native experience**, use the Android APK version (`CTG_ChatGPT.apk`).

---
© 2026 Rafionix | Developer: Rafi Chowdhury
