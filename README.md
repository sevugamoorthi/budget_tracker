
# Smart Budget Tracker (React + Capacitor Android App)

## Overview
Smart Budget Tracker is a Progressive Web App (PWA) built using **React (TypeScript)** and bundled with **Vite**.  
This guide explains how to convert it into a fully installable **Android APK** using **Capacitor**.

---

## 📦 Features
- Add, edit, and view transactions by category and month
- Real-time balance tracking and spending analytics
- Local storage for offline functionality
- PWA-ready (installable on web and mobile)
- Can be packaged as a native Android app with Capacitor

---

## 🧰 Tech Stack
- **Frontend:** React + TypeScript + Vite
- **State Management:** React Hooks (`useState`, `useEffect`, `useContext`)
- **Storage:** Local Storage (or IndexedDB if expanded)
- **Charting:** Chart.js / Recharts (if integrated)
- **Deployment:** PWA or native Android build using Capacitor

---

## ⚙️ Installation (Web App)

1. **Install dependencies:**
   ```bash
   nvm install 22
   nvm use 22
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Build production bundle:**
   ```bash
   npm run build
   ```

4. **Preview build:**
   ```bash
   npm run preview
   ```

---

## 📱 Convert to Android (.APK) using Capacitor

To generate an installable `.apk`, use the provided **build_apk_with_capacitor.sh** script.

### **1. Prerequisites**
Make sure these are installed on your system:
- **Node.js** (v16+)
- **npm** or **yarn**
- **Java JDK 11 or 17**
- **Android Studio** (with Android SDK + platform-tools)

---

### **2. Run the conversion script**
1. Place the provided script in your project folder.
2. Run the following from the root (where `package.json` is located):

   ```bash
   bash build_apk_with_capacitor.sh
   ```

This script will:
- Install npm dependencies
- Build the web project
- Initialize Capacitor
- Add the Android platform
- Copy the web build into the Android project

After completion, an `android/` folder will be created.

---

### **3. Open and Build APK in Android Studio**
1. Open **Android Studio** → “Open an existing project” → Select the `android/` folder.
2. Let Gradle sync (accept SDK installations if prompted).
3. Build the APK:
   - **Debug APK:** `Build > Build Bundle(s) / APK(s) > Build APK(s)`
   - **Release APK:** `Build > Generate Signed Bundle / APK`

Alternatively, you can build via command line:

```bash
cd android
./gradlew assembleDebug
# or
./gradlew assembleRelease
```

---

### **4. Installing the APK**
Once built, you can find your APK in:
```
android/app/build/outputs/apk/debug/app-debug.apk
```
or for release:
```
android/app/build/outputs/apk/release/app-release.apk
```

Install on your Android phone by transferring the file or using `adb install app-debug.apk`.

---

## 🌐 Optional: Build Online (PWABuilder)

If you prefer not to use Android Studio:
1. Host your web app (GitHub Pages, Vercel, Netlify, etc.)
2. Go to [https://www.pwabuilder.com](https://www.pwabuilder.com)
3. Enter your hosted URL and follow instructions to generate an Android package.

---

## 🧪 Troubleshooting
| Issue | Solution |
|--------|-----------|
| Build fails due to missing SDK | Open Android Studio → SDK Manager → install missing tools |
| App not loading in Android | Ensure correct `webDir` in `capacitor.config.json` (`build` or `dist`) |
| Permission or signing error | Create signing configs in `android/app/build.gradle` |
| Environment variables not loading | Use `.env` + Vite prefix `VITE_` (e.g., `VITE_API_KEY`) |

---

## 📄 License
This project is for educational and personal use. You may modify and redistribute it under your own license terms.

---

## 👨‍💻 Maintainer
**Developer:** G. Sevugamoorthi  
**Email:** (add yours here)  
**Goal:** Build smart financial tools with AI-powered insights for everyone.

---
