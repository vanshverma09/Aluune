# 📱 Aluune Mobile App - Complete Setup Guide

## ✅ Setup Completed

Capacitor has been successfully installed and configured for your Aluune Skincare app!

## 📋 What's Been Done

1. ✅ Installed Capacitor core packages
2. ✅ Initialized Capacitor with app details:
   - **App Name:** Aluune Skincare
   - **Bundle ID:** com.aluune.skincare
   - **Build Directory:** dist
3. ✅ Added helpful npm scripts to package.json
4. ✅ Configured splash screen settings

---

## 🚀 Next Steps to Create Your Mobile App

### Step 1: Build Your Website
```bash
npm run build
```
This creates the `dist` folder that Capacitor will use.

### Step 2: Add Mobile Platforms

#### For Android:
```bash
npm run cap:add:android
```

#### For iOS (Mac only):
```bash
npm run cap:add:ios
```

**Note:** iOS development requires macOS with Xcode installed.

### Step 3: Sync Your Code to Mobile Projects
```bash
npm run cap:sync
```

This command:
- Builds your React app
- Copies the build to iOS and Android projects
- Updates native dependencies

---

## 🎨 Adding App Icons & Splash Screens

### Quick Method (Recommended):

1. **Create your app icon:**
   - Size: 1024x1024 pixels (PNG with transparent background)
   - Name it: `icon.png`
   - Place in: `resources/` folder

2. **Create splash screen:**
   - Size: 2732x2732 pixels (PNG)
   - Name it: `splash.png`
   - Place in: `resources/` folder

3. **Generate all sizes automatically:**
   ```bash
   npm install -g cordova-res
   cordova-res ios --skip-config --copy
   cordova-res android --skip-config --copy
   ```

### Manual Method:

**Android Icons** - Create these in `android/app/src/main/res/`:
- `mipmap-mdpi/ic_launcher.png` (48x48)
- `mipmap-hdpi/ic_launcher.png` (72x72)
- `mipmap-xhdpi/ic_launcher.png` (96x96)
- `mipmap-xxhdpi/ic_launcher.png` (144x144)
- `mipmap-xxxhdpi/ic_launcher.png` (192x192)

**iOS Icons** - Will be added in Xcode (see Step 5)

---

## 📱 Building for Android

### Prerequisites:
1. Install [Android Studio](https://developer.android.com/studio)
2. Install Java JDK 17 or later
3. Set up Android SDK

### Build Steps:

1. **Build and open Android project:**
   ```bash
   npm run android:build
   ```
   Or manually:
   ```bash
   npm run build
   npx cap sync android
   npx cap open android
   ```

2. **In Android Studio:**
   - Wait for Gradle sync to complete
   - Click **Build** → **Build Bundle(s) / APK(s)** → **Build APK**
   - Find APK in: `android/app/build/outputs/apk/debug/app-debug.apk`

3. **For Play Store (Release Build):**
   - Generate signing key:
     ```bash
     keytool -genkey -v -keystore aluune-release.keystore -alias aluune -keyalg RSA -keysize 2048 -validity 10000
     ```
   - Configure signing in Android Studio
   - Build → **Generate Signed Bundle / APK**
   - Choose **Android App Bundle** (AAB) for Play Store

---

## 🍎 Building for iOS

### Prerequisites (Mac Only):
1. Install [Xcode](https://apps.apple.com/app/xcode/id497799835) from Mac App Store
2. Install Xcode Command Line Tools:
   ```bash
   xcode-select --install
   ```
3. Apple Developer Account ($99/year for App Store)

### Build Steps:

1. **Build and open iOS project:**
   ```bash
   npm run ios:build
   ```
   Or manually:
   ```bash
   npm run build
   npx cap sync ios
   npx cap open ios
   ```

2. **In Xcode:**
   - Select your development team (Apple ID)
   - Choose your target device or simulator
   - Add app icon in Assets.xcassets
   - Click **Product** → **Run** to test

3. **For App Store:**
   - Set up App Store Connect account
   - Create app profile
   - Archive: **Product** → **Archive**
   - Upload to App Store Connect
   - Submit for review

---

## 🔄 Development Workflow

### Daily Development:

1. **Make changes to React code**
2. **Test in browser:**
   ```bash
   npm run dev
   ```

3. **When ready to test on mobile:**
   ```bash
   npm run cap:sync
   ```

4. **Open in Android Studio or Xcode and run**

### Live Updates During Development:

You can configure Capacitor to load from your local dev server:

In `capacitor.config.ts`, add:
```typescript
server: {
  url: 'http://192.168.1.100:5173', // Your computer's local IP
  cleartext: true
}
```

Then:
```bash
npm run dev  # Start Vite dev server
npx cap sync
```

Open app in Android Studio/Xcode - it will load from your dev server with hot reload!

**Remember:** Remove this before building for production.

---

## 📦 Useful Commands

| Command | Description |
|---------|-------------|
| `npm run cap:sync` | Build and sync to mobile |
| `npm run cap:open:android` | Open Android Studio |
| `npm run cap:open:ios` | Open Xcode |
| `npm run android:build` | Full Android build |
| `npm run ios:build` | Full iOS build |
| `npx cap update` | Update Capacitor packages |

---

## 🔌 Adding Native Features

Capacitor has official plugins for native features:

### Install Plugins:
```bash
# Camera
npm install @capacitor/camera

# Push Notifications
npm install @capacitor/push-notifications

# Geolocation
npm install @capacitor/geolocation

# Share
npm install @capacitor/share

# Status Bar
npm install @capacitor/status-bar

# Splash Screen
npm install @capacitor/splash-screen
```

### Example Usage:

```typescript
import { Camera, CameraResultType } from '@capacitor/camera';

const takePicture = async () => {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: true,
    resultType: CameraResultType.Uri
  });
  
  // Use image.webPath
};
```

After installing plugins, sync:
```bash
npm run cap:sync
```

---

## 🐛 Common Issues & Solutions

### Issue: "No platforms found"
**Solution:** Run `npm run cap:add:android` or `npm run cap:add:ios`

### Issue: "webDir not found"
**Solution:** Run `npm run build` first

### Issue: Android build fails
**Solution:** 
- Update Android Studio
- Install required SDK versions
- Check Java version (needs JDK 17+)

### Issue: White screen on app launch
**Solution:** 
- Check if `dist` folder has `index.html`
- Verify `webDir: 'dist'` in capacitor.config.ts
- Run `npm run cap:sync` again

### Issue: API calls not working
**Solution:** 
- Update CORS settings on your backend
- Use HTTPS for production
- Check network permissions in AndroidManifest.xml

---

## 📱 App Store Submission Checklist

### Android (Google Play):
- [ ] Signed AAB file
- [ ] App icon (512x512)
- [ ] Feature graphic (1024x500)
- [ ] Screenshots (phone + tablet)
- [ ] Privacy policy URL
- [ ] App description
- [ ] Content rating questionnaire
- [ ] $25 one-time developer fee

### iOS (Apple App Store):
- [ ] Signed IPA file
- [ ] App icon (1024x1024)
- [ ] Screenshots (all device sizes)
- [ ] Privacy policy URL
- [ ] App description
- [ ] Keywords
- [ ] Support URL
- [ ] $99/year developer account

---

## 🎯 Performance Tips

1. **Optimize images** - Use WebP format
2. **Code splitting** - Already configured with Vite
3. **Lazy load routes** - Implement React.lazy()
4. **Minimize bundle size** - Remove unused dependencies
5. **Use native navigation** - For better performance
6. **Cache API responses** - Implement React Query properly

---

## 📚 Resources

- [Capacitor Documentation](https://capacitorjs.com/docs)
- [Android Developer Guide](https://developer.android.com/)
- [iOS Developer Guide](https://developer.apple.com/develop/)
- [Ionic Forum](https://forum.ionicframework.com/)
- [Play Store Console](https://play.google.com/console)
- [App Store Connect](https://appstoreconnect.apple.com/)

---

## 🆘 Need Help?

1. Check Capacitor logs: `npx cap doctor`
2. Visit Ionic Forum
3. Check GitHub issues
4. Stack Overflow with #capacitor tag

---

## 🎉 Congratulations!

Your Aluune Skincare website is now ready to become a mobile app! Follow the steps above to build and publish to app stores.

**Next immediate steps:**
1. Run `npm run build`
2. Run `npm run cap:add:android` (or ios if on Mac)
3. Add your app icons to `resources/` folder
4. Run `npm run cap:sync`
5. Open in Android Studio/Xcode and build!

Good luck! 🚀
