# RadioEchoes Android App 📻

A Progressive Web App (PWA) for [RadioEchoes.com](https://radioechoes.com) - the ultimate Old Time Radio streaming platform with 130,001 episodes across 21 genres.

## Features

- 📻 **Browse 21 Genres** - Adventure, Comedy, Detective, Drama, SciFi, Western, and more
- 🔍 **Search** - Find shows and episodes instantly
- 🎛️ **Spin the Dial** - Discover random shows from the entire collection
- 📦 **Collections** - Curated themed collections (Christmas, Thanksgiving, etc.)
- 📅 **On This Day** - Shows that originally aired on this date
- 🆕 **Recent Additions** - Latest episodes added to the platform
- 🎵 **Audio Player** - Built-in player with controls
- 📱 **Installable PWA** - Works like a native Android app
- 📴 **Offline Support** - Service worker for offline capability

## Installation Options

### Option 1: Install as PWA (Easiest)

1. Open the app URL in Chrome on your Android phone
2. Tap the menu (⋮) → "Add to Home Screen" or "Install App"
3. The app will install like a native app with its own icon

### Option 2: Build as APK (Native Android App)

#### Prerequisites

- Node.js 18+ and npm
- Android Studio (for building APK)
- Java JDK 21+ (required by Capacitor 6+)

#### Steps to Build APK

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/radioechoes-app.git
cd radioechoes-app

# 2. Install dependencies
npm install

# 3. Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android
npm install @capacitor/splash-screen

# 4. Build the web app
npm run build

# 5. Add Android platform
npx cap add android

# 6. Sync web assets to Android
npx cap sync android

# 7. Open in Android Studio
npx cap open android
```

#### In Android Studio:

1. Wait for Gradle sync to complete
2. Go to **Build → Generate Signed Bundle / APK**
3. Choose **APK**
4. Create a new keystore (or use existing)
5. Select **release** build variant
6. Build the APK

The APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

#### Quick APK Build (Command Line)

```bash
# After steps 1-6 above:
cd android
./gradlew assembleDebug

# APK will be at:
# android/app/build/outputs/apk/debug/app-debug.apk
```

#### Automated GitHub Actions Build

The easiest way to get an APK is through GitHub Actions:

1. Push this repo to GitHub
2. Go to the **Actions** tab
3. The "Build APK" workflow runs automatically on every push to `main`
4. Download the APK from the workflow artifacts or from **Releases**

### Option 3: GitHub Actions (Automated APK)

This repo includes a GitHub Actions workflow that automatically builds the APK on every push.

1. Push this repo to GitHub
2. Go to **Actions** tab
3. The "Build APK" workflow will run automatically
4. Download the APK from the workflow artifacts

## Project Structure

```
radioechoes-app/
├── public/
│   ├── manifest.json      # PWA manifest
│   ├── sw.js              # Service worker
│   └── icons/             # App icons (various sizes)
├── src/
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   ├── index.css          # Global styles
│   ├── types.ts           # TypeScript types
│   └── data.ts            # Data layer (replace with API/scraper)
├── capacitor.config.ts    # Capacitor configuration
├── vite.config.js         # Vite build config
├── package.json
└── README.md
```

## Integrating Your Scraper

The app is designed to work with your metadata scraper! Here's how to integrate:

### Current Architecture

The `src/data.ts` file contains static data that mirrors the RadioEchoes.com structure. Replace this with API calls to your scraper:

```typescript
// src/services/api.ts (create this file)
const API_BASE = 'http://your-scraper-api.com'; // or localhost for dev

export async function fetchGenres() {
  const res = await fetch(`${API_BASE}/genres`);
  return res.json();
}

export async function fetchSeries(genre: string) {
  const res = await fetch(`${API_BASE}/series?genre=${genre}`);
  return res.json();
}

export async function fetchEpisodes(series: string) {
  const res = await fetch(`${API_BASE}/episodes?series=${series}`);
  return res.json();
}

export async function searchShows(query: string) {
  const res = await fetch(`${API_BASE}/search?q=${query}`);
  return res.json();
}

export async function fetchRecent(limit = 50) {
  const res = await fetch(`${API_BASE}/recent?limit=${limit}`);
  return res.json();
}

export async function fetchOnThisDay() {
  const res = await fetch(`${API_BASE}/onthisday`);
  return res.json();
}

export async function fetchCollections() {
  const res = await fetch(`${API_BASE}/collections`);
  return res.json();
}
```

### Recommended Scraper API Endpoints

Your scraper should expose these endpoints:

| Endpoint | Description |
|----------|-------------|
| `GET /genres` | List all genres with episode counts |
| `GET /series?genre=X` | List series in a genre |
| `GET /episodes?series=X` | List episodes in a series |
| `GET /search?q=X` | Full-text search |
| `GET /recent` | Recently added episodes |
| `GET /onthisday` | Episodes that aired on this date |
| `GET /collections` | List curated collections |
| `GET /stream/:id` | Direct audio stream URL |
| `GET /download/:id` | Direct download URL |

### Audio Streaming

For direct audio playback in the app, your scraper should provide direct audio file URLs. Update the `playEpisode` function in `App.tsx`:

```typescript
const playEpisode = (episode: Episode) => {
  if (audioRef.current) {
    audioRef.current.src = episode.directAudioUrl; // from your scraper
    audioRef.current.play();
  }
  // ...
};
```

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Type check
npm run typecheck
```

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **Capacitor** - Native Android wrapper
- **Lucide React** - Icons
- **PWA** - Progressive Web App support

## Troubleshooting

### GitHub Actions Build Fails

If the GitHub Actions workflow fails:

1. Check the **Actions** tab for the error log
2. Common issues:
   - **Java version**: The workflow uses Java 21 automatically
   - **npm install fails**: Try deleting `package-lock.json` and pushing again
   - **Gradle build fails**: Check if Capacitor version is compatible

### "Duplicate class kotlin.collections.jdk8" Error

This is a Kotlin stdlib version conflict. Since Kotlin 1.8, the `kotlin-stdlib-jdk7` and `kotlin-stdlib-jdk8` modules were merged into the main `kotlin-stdlib`. The fix is automatically applied by the GitHub Actions workflow and the `build-apk.sh` script. It adds this to `android/app/build.gradle`:

```gradle
configurations.all {
    resolutionStrategy {
        force 'org.jetbrains.kotlin:kotlin-stdlib:1.9.24'
        force 'org.jetbrains.kotlin:kotlin-stdlib-jdk7:1.9.24'
        force 'org.jetbrains.kotlin:kotlin-stdlib-jdk8:1.9.24'
    }
}
```

### Local Build Issues

#### "invalid source release: 21" Error

If you see this error when building locally:
```
error: invalid source release: 21
```

This means your Java version is too old. Capacitor 6+ requires **Java 21**. Fix:

1. Install JDK 21: `sudo apt install openjdk-21-jdk` (Ubuntu) or download from [Adoptium](https://adoptium.net/)
2. Set `JAVA_HOME` to point to JDK 21
3. Re-run the build

#### "flatDir" Warning

The `flatDir` warning is harmless and can be ignored. It's a standard Capacitor configuration.

## License

This app is a client for [RadioEchoes.com](https://radioechoes.com). All radio content belongs to its respective owners. RadioEchoes provides this content for free.

## Support RadioEchoes

If you enjoy the content, please consider [supporting RadioEchoes](https://future.radioechoes.com/?page=support) with a donation!
