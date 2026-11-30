# RadioEchoes Scraper Integration Guide

This document explains how to integrate your metadata scraper with the RadioEchoes app.

## Architecture Overview

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  RadioEchoes    │────▶│   Your Scraper   │────▶│  RadioEchoes    │
│  Website        │     │   (API Server)   │     │  Android App    │
│  (source)       │     │   (middleware)    │     │  (client)       │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                                │
                         ┌──────┴──────┐
                         │  Database   │
                         │  (metadata) │
                         └─────────────┘
```

## What Your Scraper Should Collect

### 1. Genre Data
```json
{
  "genres": [
    { "name": "Comedy", "episodeCount": 21145 },
    { "name": "Drama", "episodeCount": 19740 },
    ...
  ]
}
```

### 2. Series Data
```json
{
  "series": [
    { 
      "name": "Jack Benny Program",
      "genre": "Comedy",
      "episodeCount": 234,
      "description": "Classic comedy starring Jack Benny",
      "years": "1932-1955"
    }
  ]
}
```

### 3. Episode Data
```json
{
  "episodes": [
    {
      "id": 10118,
      "series": "Jack Benny Program",
      "title": "Buck Benny",
      "date": "1936.11.29",
      "duration": "00:29:30",
      "size": "13.5 MB",
      "genre": "Comedy",
      "audioUrl": "https://...",
      "downloadUrl": "https://..."
    }
  ]
}
```

### 4. Collections
```json
{
  "collections": [
    {
      "id": "christmas-on-the-radio",
      "name": "Christmas on the Radio",
      "description": "...",
      "episodeCount": 1226,
      "icon": "🎄",
      "episodes": [12345, 12346, ...]
    }
  ]
}
```

## Recommended Scraper Tech Stack

- **Python** with `requests` + `BeautifulSoup` or `Scrapy`
- **Node.js** with `cheerio` or `puppeteer`
- **Database**: SQLite, PostgreSQL, or MongoDB
- **API**: FastAPI (Python) or Express (Node.js)

## Example Scraper (Python)

```python
import requests
from bs4 import BeautifulSoup
import json

BASE_URL = "https://radioechoes.com"

def scrape_genres():
    """Scrape all genres from the genre page"""
    resp = requests.get(f"{BASE_URL}/?page=genre")
    soup = BeautifulSoup(resp.text, 'html.parser')
    
    genres = []
    # Parse genre links and episode counts from the page
    # ... implementation depends on page structure
    
    return genres

def scrape_series(genre):
    """Scrape all series in a genre"""
    resp = requests.get(f"{BASE_URL}/?page=genre&genre={genre}")
    # ... parse series list
    
def scrape_episodes(series):
    """Scrape all episodes in a series"""
    resp = requests.get(f"{BASE_URL}/?page=series&series={series}")
    # ... parse episode list with play/download links

def scrape_recent():
    """Scrape recent additions"""
    resp = requests.get(f"{BASE_URL}/?page=recent")
    # ... parse the 250 most recent episodes
```

## Example API Server (FastAPI)

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sqlite3

app = FastAPI()

# Enable CORS for the app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/genres")
def get_genres():
    conn = sqlite3.connect('radioechoes.db')
    cursor = conn.execute("SELECT name, episode_count FROM genres ORDER BY name")
    return [{"name": r[0], "episodeCount": r[1]} for r in cursor.fetchall()]

@app.get("/api/series")
def get_series(genre: str = None):
    conn = sqlite3.connect('radioechoes.db')
    if genre:
        cursor = conn.execute(
            "SELECT name, genre, episode_count FROM series WHERE genre = ? ORDER BY name",
            (genre,)
        )
    else:
        cursor = conn.execute("SELECT name, genre, episode_count FROM series ORDER BY name")
    return [{"name": r[0], "genre": r[1], "episodeCount": r[2]} for r in cursor.fetchall()]

@app.get("/api/episodes")
def get_episodes(series: str = None, genre: str = None, limit: int = 100, offset: int = 0):
    conn = sqlite3.connect('radioechoes.db')
    query = "SELECT * FROM episodes WHERE 1=1"
    params = []
    
    if series:
        query += " AND series = ?"
        params.append(series)
    if genre:
        query += " AND genre = ?"
        params.append(genre)
    
    query += f" ORDER BY added_date DESC LIMIT ? OFFSET ?"
    params.extend([limit, offset])
    
    cursor = conn.execute(query, params)
    columns = [d[0] for d in cursor.description]
    return [dict(zip(columns, r)) for r in cursor.fetchall()]

@app.get("/api/search")
def search(q: str, limit: int = 50):
    conn = sqlite3.connect('radioechoes.db')
    cursor = conn.execute(
        """SELECT * FROM episodes 
           WHERE series LIKE ? OR title LIKE ? OR genre LIKE ?
           ORDER BY added_date DESC LIMIT ?""",
        (f'%{q}%', f'%{q}%', f'%{q}%', limit)
    )
    columns = [d[0] for d in cursor.description]
    return [dict(zip(columns, r)) for r in cursor.fetchall()]

@app.get("/api/recent")
def get_recent(limit: int = 50):
    conn = sqlite3.connect('radioechoes.db')
    cursor = conn.execute(
        "SELECT * FROM episodes ORDER BY added_date DESC LIMIT ?",
        (limit,)
    )
    columns = [d[0] for d in cursor.description]
    return [dict(zip(columns, r)) for r in cursor.fetchall()]

@app.get("/api/onthisday")
def get_on_this_day():
    from datetime import datetime
    today = datetime.now()
    conn = sqlite3.connect('radioechoes.db')
    cursor = conn.execute(
        """SELECT * FROM episodes 
           WHERE strftime('%m-%d', broadcast_date) = ?
           ORDER BY year""",
        (today.strftime('%m-%d'),)
    )
    columns = [d[0] for d in cursor.description]
    return [dict(zip(columns, r)) for r in cursor.fetchall()]
```

## Database Schema

```sql
CREATE TABLE genres (
    name TEXT PRIMARY KEY,
    episode_count INTEGER
);

CREATE TABLE series (
    name TEXT PRIMARY KEY,
    genre TEXT,
    episode_count INTEGER,
    description TEXT,
    years TEXT
);

CREATE TABLE episodes (
    id INTEGER PRIMARY KEY,
    series TEXT,
    title TEXT,
    broadcast_date TEXT,
    duration TEXT,
    size TEXT,
    genre TEXT,
    added_date TEXT,
    audio_url TEXT,
    download_url TEXT,
    FOREIGN KEY (series) REFERENCES series(name)
);

CREATE TABLE collections (
    id TEXT PRIMARY KEY,
    name TEXT,
    description TEXT,
    episode_count INTEGER,
    icon TEXT
);

CREATE TABLE collection_episodes (
    collection_id TEXT,
    episode_id INTEGER,
    FOREIGN KEY (collection_id) REFERENCES collections(id),
    FOREIGN KEY (episode_id) REFERENCES episodes(id)
);

-- Index for fast searching
CREATE INDEX idx_episodes_series ON episodes(series);
CREATE INDEX idx_episodes_genre ON episodes(genre);
CREATE INDEX idx_episodes_added ON episodes(added_date DESC);
CREATE INDEX idx_episodes_search ON episodes(series, title, genre);
```

## Integration Steps

1. **Build your scraper** to collect metadata from RadioEchoes.com
2. **Store in database** using the schema above
3. **Create API endpoints** matching the ones documented
4. **Update `src/data.ts`** in the app to call your API instead of using static data
5. **For audio playback**: Your API should return direct audio file URLs so the app can play them natively

## Audio Playback

The most important integration point is audio. RadioEchoes.com streams audio through their player. Your scraper should:

1. Find the actual audio file URLs (usually MP3 files)
2. Store them in the database
3. Expose them via the API as `audio_url`

Then in the app, update the player to use direct URLs:

```typescript
// In App.tsx, update playEpisode:
const playEpisode = (episode: Episode) => {
  const audio = new Audio(episode.audioUrl); // Direct MP3 URL from your API
  audio.play();
  // ...
};
```

## Deployment

- Host your API on a VPS, Railway, Render, or similar
- Update the app's API base URL to point to your server
- Rebuild and deploy the app

## Build Requirements

- **Java JDK 21+** is required to build the Android APK (Capacitor 6+ requirement)
- If building locally, ensure `JAVA_HOME` points to a JDK 21 installation
- The GitHub Actions workflow automatically uses Java 21
