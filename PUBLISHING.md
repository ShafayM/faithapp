# Faith App: from this folder to Google Play and the App Store

## 1. What this project is
A real Expo (React Native) app for iOS and Android.
- Native screens: Home, Quran (Al-Fatihah reader with tap-a-word pronunciation), Namaz (real prayer times for your location + rakat of every prayer), Verse of the hour (real hourly notifications), Games hub.
- Bundled scenes that run offline inside the app: Zikr (cave scene + bead string), Rocks to the garden, Verse journey, and the book-opening intro. Their source is `assets/web/faith-app.html`.

## 2. Before you build: replace these placeholders
1. `app.json` → `ios.bundleIdentifier` and `android.package` (now `com.yourcompany.faithapp`). Pick once; it can never change after you publish.
2. `app.json` → `name` (now "Faith App") and the icons in `assets/images/` (current icons are simple placeholders I generated).
3. Privacy policy URL and a support email (both stores require them).

## 3. Run it on your phone (free, 10 minutes)
```
npm install
npx expo start
```
Install "Expo Go" on your phone and scan the QR code. Notifications and some native features need a development build instead:
```
npx eas-cli@latest login
npx eas-cli@latest build --profile development --platform android
```

## 4. Accounts you need
- Google Play Console: one-time US$25.
- Apple Developer Program: US$99 per year. Needed for any iPhone build or App Store release.
- Free Expo account (expo.dev) for the cloud builds. No Mac is needed.

## 5. Build and submit
```
npx eas-cli@latest build --platform all --profile production
npx eas-cli@latest submit --platform android
npx eas-cli@latest submit --platform ios
```
EAS asks you to log in to Apple and Google the first time and creates the signing keys for you.

## 6. Store listing checklist
- Icon (done, replace if you want), 2 to 8 screenshots per device size, short and long description.
- Privacy policy URL. Data safety (Google) and App Privacy (Apple): the app stores settings on the device only. Location is optional and used only for prayer times. Notifications are local.
- Content rating questionnaire (it is a religious reference app, no violence or gambling; the rocks game shows a stylised fire canyon, answer the questions honestly).
- Apple review: the app must be more than a website. It has native screens, location and local notifications, which helps. Mention in the review notes that games run offline in the app.

## 7. Before launch, content review
- Have a qualified scholar check every Arabic text, transliteration, translation, rakat count and the quiz questions. The English meanings are written for this prototype, not taken from a published translation.
- Before adding more surahs, choose a licensed Quran text and translation source.
- Prayer times use the Karachi method with Hanafi Asr. Add a setting if you want other methods.

## 8. Not in this first version (planned)
- Recitation practice with red highlights (needs a speech-recognition module; the web prototype used the browser's).
- Upload a PDF or photo to make a new zikr (needs an AI/OCR service behind your own server).
- Real reciter audio (needs a licence).
- More surahs.

## 9. Editing the bundled scenes
Edit `assets/web/faith-app.html`, then run `node scripts/build-web.js`. It regenerates `src/web/appHtml.ts`.
The games and zikr load Google Fonts when online and fall back to system fonts offline. Bundle the fonts into the HTML if you want identical offline looks.
