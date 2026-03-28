import os
import sys
from pathlib import Path

# resolve .env file path
PROJECT_ROOT = Path(__file__).parent.parent
ENV_FILE = PROJECT_ROOT / ".env"

print(f"[CONFIG DEBUG] Loading from: {ENV_FILE}", file=sys.stderr)
print(f"[CONFIG DEBUG] File exists: {ENV_FILE.exists()}", file=sys.stderr)

# Read .env file directly (more reliable than load_dotenv + os.getenv in multiprocessing)
def load_env_file(env_path):
    """Load .env file into a dictionary."""
    env_vars = {}
    if env_path.exists():
        with open(env_path, 'r', encoding='utf-8-sig') as f:  # utf-8-sig removes BOM
            for line in f:
                line = line.strip()
                if line and not line.startswith('#'):
                    if '=' in line:
                        key, value = line.split('=', 1)
                        key = key.strip()
                        value = value.strip()
                        # Remove any quotes
                        if value.startswith('"') and value.endswith('"'):
                            value = value[1:-1]
                        env_vars[key] = value
                        print(f"[CONFIG DEBUG] Parsed: '{key}' = {value[:20] if len(value) > 20 else value}...", file=sys.stderr)
    return env_vars

config = load_env_file(ENV_FILE)

# Spotify configuration
SPOTIFY_CLIENT_ID = config.get("SPOTIFY_CLIENT_ID")
SPOTIFY_CLIENT_SECRET = config.get("SPOTIFY_CLIENT_SECRET")
SPOTIFY_REDIRECT_URI = config.get("SPOTIFY_REDIRECT_URI", "http://127.0.0.1:8000/callback")

print(f"[CONFIG DEBUG] SPOTIFY_CLIENT_ID: {SPOTIFY_CLIENT_ID[:15] if SPOTIFY_CLIENT_ID else 'NOT FOUND'}...", file=sys.stderr)
print(f"[CONFIG DEBUG] SPOTIFY_CLIENT_SECRET: {SPOTIFY_CLIENT_SECRET[:10] if SPOTIFY_CLIENT_SECRET else 'NOT FOUND'}...", file=sys.stderr)

SPOTIFY_SCOPES = "user-top-read playlist-modify-public playlist-modify-private"

# YouTube configuration
YOUTUBE_CREDENTIALS_FILENAME = config.get("YOUTUBE_CREDENTIALS_FILE", "client_secret_362015928015-g6ieu1iak8uvau74e2hku3eevqaujkes.apps.googleusercontent.com.json")
YOUTUBE_CREDENTIALS_FILE = PROJECT_ROOT / YOUTUBE_CREDENTIALS_FILENAME
YOUTUBE_SCOPES = ["https://www.googleapis.com/auth/youtube.readonly", "https://www.googleapis.com/auth/youtube"]

# Notification / email
SMTP_SERVER = config.get("SMTP_SERVER")
SMTP_PORT = int(config.get("SMTP_PORT", "587"))
SMTP_USER = config.get("SMTP_USER")
SMTP_PASSWORD = config.get("SMTP_PASSWORD")

# Session
SECRET_KEY = config.get("SECRET_KEY", "change-me-in-production")
