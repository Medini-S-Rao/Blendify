# Blendify 🎵

> Cross-platform music blend — connect your Spotify and YouTube Music accounts to generate a shared playlist and see how well your music tastes match.

## What it does

Two people on different music platforms create a **blend session** using a shared code. Blendify pulls Spotify top tracks and YouTube Music liked songs, maps them onto Spotify, mixes them together, and creates a playlist on both platforms — plus a **music taste match score** showing how much your libraries overlap.

---

## Features

- 🔗 **Share-link / join-code session** — one person creates, the other joins with an 8-character code (works across different devices)
- 🎵 **Spotify + YouTube Music** — fetches Spotify top tracks and YouTube Music liked songs (music category only, not random liked videos)
- 📊 **Blend percentage bar** — shows what % of the playlist came from each platform
- 🤝 **Taste match insight** — Jaccard similarity score across shared tracks and artists
- ✨ **Parallel generation** — YouTube → Spotify mapping runs with `ThreadPoolExecutor`
- ⚠️ **Graceful quota handling** — YouTube API quota exceeded falls back to Spotify-only blend with a warning

---

## Tech stack

| Layer | Tech |
|---|---|
| Backend | Python · FastAPI · uvicorn |
| Frontend | React 18 · Vite |
| Spotify | spotipy (SpotifyOAuth) |
| YouTube | google-auth-oauthlib · googleapiclient |
| Styling | Inline React styles (dark theme) |

---

## Project structure

```
backend/
  main.py              # FastAPI app, all endpoints, blend generation
  spotify_service.py   # Spotify OAuth + top tracks
  youtube_service.py   # Google OAuth + liked music (music category filter)
  blend_engine.py      # Deduplication + shuffle logic
  mapper.py            # YouTube title → Spotify track search
  normalizer.py        # Title cleanup (strips "(Official Video)" etc.)
  playlist_creator.py  # Creates playlists on Spotify and YouTube
  config.py            # Env var loading
frontend/
  src/
    App.jsx            # Session create/join UI, multi-device instructions
    LoginButtons.jsx   # Spotify + Google auth buttons
    PlaylistGenerator.jsx  # Generate CTA with spinner
    ResultsView.jsx    # Blend bar, taste match card, playlist links
```

---

## Setup

### Prerequisites

- Python 3.11+
- Node.js 18+
- A [Spotify Developer app](https://developer.spotify.com/dashboard) with redirect URI `http://127.0.0.1:8000/callback`
- A [Google Cloud project](https://console.cloud.google.com/) with the YouTube Data API v3 enabled and OAuth 2.0 credentials, redirect URI `http://localhost:8000/google_callback`

### 1. Clone

```bash
git clone https://github.com/Medini-S-Rao/Blendify.git
cd Blendify
```

### 2. Backend

```bash
pip install -r requirements.txt
```

Create a `.env` file in the project root:

```env
SPOTIFY_CLIENT_ID=your_spotify_client_id
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
SPOTIFY_REDIRECT_URI=http://127.0.0.1:8000/callback

YOUTUBE_REDIRECT_URI=http://localhost:8000/google_callback
SECRET_KEY=any_random_secret_string
```

Download your Google OAuth credentials JSON from the Google Cloud Console and place it in the project root. Update `backend/config.py` if the filename differs.

Start the backend:

```bash
python -m uvicorn backend.main:app --reload
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:3000`.

---

## Usage

### Same device
1. Open `http://localhost:3000`
2. Click **+ New Session**
3. Click **Login with Spotify** → authorise
4. Click **Login with Google** → authorise
5. Click **✨ Generate Blend Playlist**

### Two different devices
1. **Person A** (Spotify): creates the session, copies the **invite link**
2. **Person B** (YouTube): opens the invite link on their device, clicks **Login with Google**
3. Once both status pills show **Connected**, either person clicks **Generate**

---

## API endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/blend/session` | Create a new blend session, returns code + join URL |
| `GET` | `/blend/session/{code}` | Poll session status (has_spotify, has_youtube, result) |
| `GET` | `/auth/spotify?blend_code=X` | Redirect to Spotify OAuth |
| `GET` | `/callback` | Spotify OAuth callback |
| `GET` | `/auth/google?blend_code=X` | Redirect to Google OAuth |
| `GET` | `/google_callback` | Google OAuth callback |
| `POST` | `/blend/generate` | Run blend generation, returns playlist URLs + stats |

---

## Notes

- **YouTube API quota** resets daily at midnight Pacific Time (07:00 UTC). When exceeded, Blendify falls back to a Spotify-only blend and shows a warning.
- Blend sessions are stored **in-memory** — restarting the backend clears all sessions. Re-authenticate after a server restart.
- The taste match score uses Jaccard similarity over normalised `"artist track-name"` strings (not Spotify IDs) so album vs single versions of the same song still count as a match.

---

## License

MIT
