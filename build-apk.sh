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
    echo "❌ Java is not installed. Please install JDK 21+"
    exit 1
fi

# Check Java version
JAVA_VERSION=$(java -version 2>&1 | head -n 1 | cut -d'"' -f2 | cut -d'.' -f1)
if [ "$JAVA_VERSION" -lt 21 ] 2>/dev/null; then
    echo "❌ Java 21+ is required. Current version: $JAVA_VERSION"
    echo "   Please install JDK 21+ from https://adoptium.net/"
    exit 1
fi
echo "✅ Java $(java -version 2>&1 | head -1)"

# Install dependencies
echo ""
echo "Installing npm dependencies..."
npm install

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

# Fix Kotlin stdlib duplicate classes
echo ""
echo "Applying Kotlin stdlib fix..."

# Check if fix already applied
if ! grep -q "kotlin-stdlib:1.9.24" android/app/build.gradle 2>/dev/null; then
    cat >> android/app/build.gradle << 'EOF'

    // Fix Kotlin stdlib duplicate class conflicts
    configurations.all {
        resolutionStrategy {
            force 'org.jetbrains.kotlin:kotlin-stdlib:1.9.24'
            force 'org.jetbrains.kotlin:kotlin-stdlib-jdk7:1.9.24'
            force 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:1.9.24'
        }
    }
EOF

    cat >> android/build.gradle << 'EOF'

    // Fix Kotlin stdlib duplicate class conflicts across all modules
    subprojects {
        configurations.all {
            resolutionStrategy {
                force 'org.jetbrains.kotlin:kotlin-stdlib:1.9.24'
                force 'org.jetbrains.kotlin:kotlin-stdlib-jdk7:1.9.24'
                force 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:1.9.24'
            }
        }
    }
EOF
    echo "✅ Kotlin stdlib fix applied"
else
    echo "✅ Kotlin stdlib fix already present"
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
