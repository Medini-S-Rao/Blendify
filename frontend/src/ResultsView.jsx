import React, { useState } from "react";

const s = {
  card: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "1.5rem",
    marginBottom: "1rem",
  },
  sectionTitle: {
    fontSize: "0.75rem",
    fontWeight: "700",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#aaa",
    marginBottom: "1rem",
    marginTop: 0,
  },
  blendLabel: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.85rem",
    marginBottom: "0.4rem",
    fontWeight: "600",
  },
  barTrack: {
    height: "10px",
    borderRadius: "100px",
    background: "rgba(255,255,255,0.1)",
    overflow: "hidden",
    display: "flex",
  },
  platformCard: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "12px",
    padding: "0.9rem 1.1rem",
    marginBottom: "0.6rem",
  },
  platformRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
  },
  platformName: {
    fontWeight: "700",
    fontSize: "0.95rem",
  },
  openBtn: (color) => ({
    background: `${color}22`,
    color: color,
    border: `1px solid ${color}66`,
    borderRadius: "8px",
    padding: "0.4rem 0.9rem",
    fontWeight: "700",
    fontSize: "0.85rem",
    cursor: "pointer",
    textDecoration: "none",
    display: "inline-block",
  }),
  warnBox: {
    background: "rgba(255,165,0,0.1)",
    border: "1px solid rgba(255,165,0,0.4)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#ffb347",
    fontSize: "0.88rem",
    marginBottom: "0.6rem",
  },
  toggleBtn: {
    background: "none",
    border: "none",
    color: "#aaa",
    cursor: "pointer",
    fontSize: "0.85rem",
    padding: "0.3rem 0",
    marginTop: "0.25rem",
  },
  trackList: {
    marginTop: "0.5rem",
    paddingLeft: "1.1rem",
    color: "#888",
    fontSize: "0.83rem",
    lineHeight: "1.6",
  },
  matchCard: (pct) => ({
    background:
      pct >= 70
        ? "rgba(29,185,84,0.08)"
        : pct >= 40
          ? "rgba(255,200,0,0.08)"
          : "rgba(255,100,100,0.08)",
    border: `1px solid ${
      pct >= 70
        ? "rgba(29,185,84,0.3)"
        : pct >= 40
          ? "rgba(255,200,0,0.3)"
          : "rgba(255,100,100,0.3)"
    }`,
    borderRadius: "12px",
    padding: "1rem 1.1rem",
    marginBottom: "1rem",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  }),
  matchScore: (pct) => ({
    fontSize: "2rem",
    fontWeight: "900",
    lineHeight: 1,
    color: pct >= 70 ? "#1DB954" : pct >= 40 ? "#FFD700" : "#FF6B6B",
    minWidth: "3.5rem",
    textAlign: "center",
  }),
  matchBarTrack: {
    height: "6px",
    borderRadius: "100px",
    background: "rgba(255,255,255,0.1)",
    overflow: "hidden",
    marginTop: "0.35rem",
  },
};

function ResultsView({ status }) {
  const [showSkipped, setShowSkipped] = useState(false);
  const bs = status?.blend_stats;
  const spotifyPct = bs?.spotify_pct ?? 0;
  const youtubePct = bs?.youtube_pct ?? 0;
  const total = bs?.total ?? 0;
  const matchPct = bs?.taste_match_pct ?? null;
  const sharedTracks = bs?.shared_tracks ?? 0;
  const sharedArtists = bs?.shared_artists ?? 0;

  const matchLabel =
    matchPct === null
      ? null
      : matchPct >= 70
        ? "Great taste match! 🔥"
        : matchPct >= 40
          ? "Decent overlap — you share some favourites"
          : "Very different tastes — an adventurous blend!";

  return (
    <div style={s.card}>
      <p style={s.sectionTitle}>Your Blend</p>

      {/* Blend percentage bar */}
      {total > 0 && (
        <div style={{ marginBottom: "1.25rem" }}>
          <div style={s.blendLabel}>
            <span style={{ color: "#1DB954" }}>🎵 Spotify — {spotifyPct}%</span>
            <span style={{ color: "#888", fontWeight: "400" }}>
              {total} tracks
            </span>
            <span style={{ color: "#FF0000" }}>{youtubePct}% — ▶ YouTube</span>
          </div>
          <div style={s.barTrack}>
            <div
              style={{
                width: `${spotifyPct}%`,
                background: "#1DB954",
                transition: "width 0.8s ease",
              }}
            />
            <div
              style={{
                width: `${youtubePct}%`,
                background: "#FF0000",
                transition: "width 0.8s ease",
              }}
            />
          </div>
        </div>
      )}

      {/* Taste match insight */}
      {matchPct !== null && (
        <div style={s.matchCard(matchPct)}>
          <div style={s.matchScore(matchPct)}>{matchPct}%</div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontWeight: "700",
                fontSize: "0.95rem",
                marginBottom: "0.2rem",
              }}
            >
              Music Taste Match
            </div>
            <div
              style={{
                fontSize: "0.82rem",
                color: "#aaa",
                marginBottom: "0.4rem",
              }}
            >
              {matchLabel}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#777" }}>
              {sharedTracks > 0 && (
                <span>
                  {sharedTracks} track{sharedTracks !== 1 ? "s" : ""} in common
                  ·{" "}
                </span>
              )}
              {sharedArtists > 0
                ? `${sharedArtists} shared artist${sharedArtists !== 1 ? "s" : ""}`
                : "no overlapping artists"}
            </div>
            <div style={s.matchBarTrack}>
              <div
                style={{
                  width: `${matchPct}%`,
                  height: "100%",
                  background:
                    matchPct >= 70
                      ? "#1DB954"
                      : matchPct >= 40
                        ? "#FFD700"
                        : "#FF6B6B",
                  transition: "width 0.8s ease",
                  borderRadius: "100px",
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Platform links */}
      {status.spotify_url && (
        <div style={s.platformCard}>
          <div style={s.platformRow}>
            <span style={{ fontSize: "1.3rem" }}>🎵</span>
            <div>
              <div style={{ ...s.platformName, color: "#1DB954" }}>
                Spotify Playlist
              </div>
              <div style={{ fontSize: "0.78rem", color: "#888" }}>
                {bs?.spotify_count ?? "?"} tracks from Spotify
              </div>
            </div>
          </div>
          <a
            href={status.spotify_url}
            target="_blank"
            rel="noreferrer"
            style={s.openBtn("#1DB954")}
          >
            Open ↗
          </a>
        </div>
      )}

      {status.youtube_url && (
        <div style={s.platformCard}>
          <div style={s.platformRow}>
            <span style={{ fontSize: "1.3rem" }}>▶</span>
            <div>
              <div style={{ ...s.platformName, color: "#FF0000" }}>
                YouTube Playlist
              </div>
              <div style={{ fontSize: "0.78rem", color: "#888" }}>
                {bs?.youtube_count ?? "?"} tracks from YouTube
              </div>
            </div>
          </div>
          <a
            href={status.youtube_url}
            target="_blank"
            rel="noreferrer"
            style={s.openBtn("#FF0000")}
          >
            Open ↗
          </a>
        </div>
      )}

      {/* YouTube warning */}
      {status.youtube_warning && (
        <div style={s.warnBox}>⚠️ {status.youtube_warning}</div>
      )}

      {/* Skipped tracks */}
      {status.skipped && status.skipped.length > 0 && (
        <div>
          <button
            style={s.toggleBtn}
            onClick={() => setShowSkipped(!showSkipped)}
          >
            {showSkipped ? "▲" : "▼"} {status.skipped.length} unmatched track
            {status.skipped.length !== 1 ? "s" : ""}
          </button>
          {showSkipped && (
            <ul style={s.trackList}>
              {status.skipped.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default ResultsView;
