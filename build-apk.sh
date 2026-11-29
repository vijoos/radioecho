#!/bin/bash
# RadioEchoes App - Quick APK Build Script
# Run this after cloning the repo

echo "📻 RadioEchoes APK Builder"
echo "=========================="
echo ""

# Check prerequisites
echo "Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi
echo "✅ Node.js $(node -v)"

if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install JDK 17+"
    exit 1
fi
echo "✅ Java $(java -version 2>&1 | head -1)"

# Install dependencies
echo ""
echo "Installing npm dependencies..."
npm install

# Install Capacitor packages
echo ""
echo "Installing Capacitor..."
npm install @capacitor/core @capacitor/cli @capacitor/android

# Build the web app
echo ""
echo "Building web app..."
npm run build

# Add Android platform (only if not already added)
if [ ! -d "android" ]; then
    echo ""
    echo "Adding Android platform..."
    npx cap add android
fi

# Sync assets
echo ""
echo "Syncing web assets to Android..."
npx cap sync android

# Build APK
echo ""
echo "Building APK..."
cd android
chmod +x gradlew
./gradlew assembleDebug

echo ""
echo "✅ APK built successfully!"
echo ""
echo "📱 APK location:"
echo "   android/app/build/outputs/apk/debug/app-debug.apk"
echo ""
echo "To install on your phone:"
echo "  1. Transfer the APK to your Android phone"
echo "  2. Open the file and allow 'Install from unknown sources'"
echo "  3. Tap Install"
echo ""
echo "Or use ADB:"
echo "  adb install android/app/build/outputs/apk/debug/app-debug.apk"
