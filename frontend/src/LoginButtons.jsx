import React from "react";

const API_BASE = "http://localhost:8000";

const s = {
  row: {
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
  },
  spotifyBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "#1DB954",
    color: "#000",
    border: "none",
    borderRadius: "100px",
    padding: "0.65rem 1.4rem",
    fontWeight: "700",
    fontSize: "0.9rem",
    cursor: "pointer",
    textDecoration: "none",
    transition: "opacity 0.15s",
  },
  googleBtn: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "#FF0000",
    color: "#fff",
    border: "none",
    borderRadius: "100px",
    padding: "0.65rem 1.4rem",
    fontWeight: "700",
    fontSize: "0.9rem",
    cursor: "pointer",
    textDecoration: "none",
    transition: "opacity 0.15s",
  },
  hint: {
    fontSize: "0.78rem",
    color: "#666",
    marginTop: "0.6rem",
  },
};

function LoginButtons({ blendCode }) {
  const spotifyHref = blendCode
    ? `${API_BASE}/auth/spotify?blend_code=${encodeURIComponent(blendCode)}`
    : `${API_BASE}/auth/spotify`;
  const googleHref = blendCode
    ? `${API_BASE}/auth/google?blend_code=${encodeURIComponent(blendCode)}`
    : `${API_BASE}/auth/google`;

  return (
    <div>
      <div style={s.row}>
        <a href={spotifyHref} style={s.spotifyBtn}>
          ♫ Login with Spotify
        </a>
        <a href={googleHref} style={s.googleBtn}>
          ▶ Login with Google
        </a>
      </div>
      <p style={s.hint}>
        Each person logs into their own platform — Spotify user uses the green
        button, YouTube user uses the red button.
      </p>
    </div>
  );
}

export default LoginButtons;
