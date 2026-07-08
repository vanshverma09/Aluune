# 📱 Aluune Mobile App - Hindi Quick Start Guide

## ✅ Setup Complete Ho Gaya Hai!

Aapki Aluune website ab mobile app ban sakti hai! 🎉

---

## 🚀 Ab Kya Karna Hai? (Step-by-Step)

### Step 1: Website Build Karo
```bash
npm run build
```
Ye aapki website ko `dist` folder mein build karega.

### Step 2: Mobile Platform Add Karo

**Android ke liye:**
```bash
npm run cap:add:android
```

**iPhone ke liye (sirf Mac pe):**
```bash
npm run cap:add:ios
```

> **Note:** iPhone app banane ke liye Mac computer chahiye with Xcode.

### Step 3: Code Sync Karo
```bash
npm run cap:sync
```

---

## 🎨 App Icon Kaise Banaye?

### Aasan Tarika:

1. **1024x1024 pixel ka PNG icon banao**
   - Aapka Aluune logo
   - Transparent background ke saath
   - Name: `icon.png`

2. **Us file ko `resources/` folder mein rakh do**

3. **Automatic sab sizes generate karo:**
   ```bash
   npm install -g cordova-res
   cordova-res android --skip-config --copy
   ```

### Icon Kaha Banaye?
- **Canva.com** - Free, easy to use
- **Figma.com** - Professional tool
- **Icon.kitchen** - Automatic generator

---

## 📱 Android App Kaise Banaye?

### Pehle Ye Install Karo:
1. [Android Studio](https://developer.android.com/studio) download karo

### Phir Ye Karo:

1. **Website build aur Android Studio open karo:**
   ```bash
   npm run android:build
   ```

2. **Android Studio mein:**
   - Gradle sync hone do (5-10 minutes)
   - **Build** → **Build Bundle / APK** → **Build APK**
   - APK ready! 🎉

3. **APK kaha milega:**
   ```
   android/app/build/outputs/apk/debug/app-debug.apk
   ```

4. **Is APK ko phone mein transfer karke install kar sakte ho!**

### Play Store ke liye:
1. Google Developer account banao ($25 one-time)
2. Android Studio mein: **Generate Signed Bundle**
3. AAB file upload karo Play Store pe

---

## 🍎 iPhone App Kaise Banaye? (Mac Only)

### Pehle Ye Install Karo:
1. Mac App Store se [Xcode](https://apps.apple.com/app/xcode/id497799835) download karo

### Phir Ye Karo:

1. **Website build aur Xcode open karo:**
   ```bash
   npm run ios:build
   ```

2. **Xcode mein:**
   - Apple ID add karo
   - Simulator ya phone select karo
   - **Product** → **Run** dabao
   - App run hoga! 🎉

### App Store ke liye:
1. Apple Developer account ($99/year)
2. App Store Connect pe account setup
3. Xcode mein: **Product** → **Archive**
4. Upload karo App Store pe

---

## 🔄 Roz Ka Kaam (Daily Development)

### Jab Code Change Karo:

1. **React code change karo normally**

2. **Browser mein test karo:**
   ```bash
   npm run dev
   ```

3. **Phone pe test karne ke liye:**
   ```bash
   npm run cap:sync
   ```

4. **Android Studio ya Xcode se run karo**

---

## 📱 Common Commands

```bash
# Build karke mobile pe sync karo
npm run cap:sync

# Android Studio kholo
npm run cap:open:android

# Xcode kholo (Mac only)
npm run cap:open:ios

# Android ke liye pura build
npm run android:build

# iOS ke liye pura build (Mac only)
npm run ios:build
```

---

## 🔌 Native Features Kaise Add Kare?

Camera, GPS, Push Notifications, etc. ke liye Capacitor ke plugins hai:

```bash
# Camera
npm install @capacitor/camera

# Push Notifications
npm install @capacitor/push-notifications

# Location/GPS
npm install @capacitor/geolocation

# Share button
npm install @capacitor/share
```

Install karne ke baad sync karo:
```bash
npm run cap:sync
```

---

## ❓ Common Problems

### "No platforms found" error?
**Solution:** Pehle platform add karo:
```bash
npm run cap:add:android
```

### App pe white screen aa rahi hai?
**Solution:** 
```bash
npm run build
npm run cap:sync
```

### Android build fail ho raha hai?
**Solution:**
- Android Studio update karo
- Java version check karo (JDK 17+ chahiye)

---

## 📱 App Store Pe Upload Karne Ke Liye Chahiye:

### Google Play Store:
- [ ] Signed AAB file
- [ ] App icon (512x512)
- [ ] Screenshots (4-8 required)
- [ ] App description (Hindi + English)
- [ ] Privacy policy
- [ ] $25 one-time developer fee

### Apple App Store:
- [ ] Signed IPA file
- [ ] App icon (1024x1024)
- [ ] Screenshots (sabhi iPhone sizes)
- [ ] App description
- [ ] Privacy policy
- [ ] $99/year developer account

---

## 🎯 Next Steps (Abhi Karo!)

1. ✅ **Website build karo:**
   ```bash
   npm run build
   ```

2. ✅ **Android platform add karo:**
   ```bash
   npm run cap:add:android
   ```

3. ✅ **App icon banao aur resources folder mein rakho**

4. ✅ **Sync karo:**
   ```bash
   npm run cap:sync
   ```

5. ✅ **Android Studio se run karo:**
   ```bash
   npm run cap:open:android
   ```

---

## 📚 Detailed Guide

Poori detailed guide [MOBILE_APP_GUIDE.md](MOBILE_APP_GUIDE.md) mein dekho.

---

## 🆘 Help Chahiye?

- Capacitor Docs: https://capacitorjs.com/docs
- Android Guide: https://developer.android.com/
- iOS Guide: https://developer.apple.com/

---

## 🎉 All the Best!

Aapka Aluune Skincare app jald App Store aur Play Store pe hoga! 🚀

Questions ho toh pooch sakte ho!
