# App Icons & Splash Screens Setup

## 📁 Place Your Assets Here

### Required Files:

1. **icon.png** - 1024x1024 pixels
   - Your app icon with transparent background
   - PNG format
   - Should be your Aluune logo

2. **splash.png** - 2732x2732 pixels
   - Your splash screen
   - PNG format
   - Can be your logo centered on a background

### Generate All Sizes Automatically:

Once you have icon.png and splash.png in this folder:

```bash
npm install -g cordova-res
cordova-res ios --skip-config --copy
cordova-res android --skip-config --copy
```

This will automatically generate all required icon sizes for iOS and Android!

---

## 🎨 Design Tips for Aluune App Icon:

**Color Scheme (based on your brand):**
- Dusty Blue: #9CA3AF
- Blush Pink: #FDE1D3
- Sage Green: #E8F3E8
- Cream: #F5F0EB

**Icon Ideas:**
1. Stylized "A" lettermark
2. Minimalist flower/botanical icon
3. Skincare bottle silhouette
4. Abstract skincare drops

**Best Practices:**
- Keep it simple and recognizable at small sizes
- Use flat design or minimal gradients
- Avoid text (hard to read on small icons)
- Make it stand out on both light and dark backgrounds
- Test at 48x48px to see if it's still clear

---

## 🖼️ Free Icon Generation Tools:

1. **Canva** - https://www.canva.com/
   - Free templates for app icons
   
2. **Figma** - https://www.figma.com/
   - Professional design tool

3. **IconKitchen** - https://icon.kitchen/
   - Automatic app icon generator

4. **AppIcon.co** - https://www.appicon.co/
   - Generate all sizes from one image

---

## 📱 Icon Size Requirements:

### Android:
- 48×48 (mdpi)
- 72×72 (hdpi)
- 96×96 (xhdpi)
- 144×144 (xxhdpi)
- 192×192 (xxxhdpi)

### iOS:
- 20×20, 29×29, 40×40, 58×58, 60×60
- 76×76, 80×80, 87×87, 120×120, 152×152
- 167×167, 180×180, 1024×1024

**Don't worry!** The cordova-res tool generates all of these automatically.
