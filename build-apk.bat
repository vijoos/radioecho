@echo off
REM RadioEchoes App - Quick APK Build Script for Windows
REM Run this after cloning the repo

echo 📻 RadioEchoes APK Builder
echo ==========================
echo.

REM Check prerequisites
echo Checking prerequisites...

where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+
    exit /b 1
)
echo ✅ Node.js found

where java >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Java is not installed. Please install JDK 17+
    exit /b 1
)
echo ✅ Java found

REM Install dependencies
echo.
echo Installing npm dependencies...
call npm install

REM Install Capacitor packages
echo.
echo Installing Capacitor...
call npm install @capacitor/core @capacitor/cli @capacitor/android

REM Build the web app
echo.
echo Building web app...
call npm run build

REM Add Android platform (only if not already added)
if not exist "android" (
    echo.
    echo Adding Android platform...
    call npx cap add android
)

REM Sync assets
echo.
echo Syncing web assets to Android...
call npx cap sync android

REM Build APK
echo.
echo Building APK...
cd android
call gradlew.bat assembleDebug

echo.
echo ✅ APK built successfully!
echo.
echo 📱 APK location:
echo    android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo To install on your phone:
echo   1. Transfer the APK to your Android phone
echo   2. Open the file and allow 'Install from unknown sources'
echo   3. Tap Install
