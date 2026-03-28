import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:8000";

const s = {
  generateBtn: (loading) => ({
    width: "100%",
    padding: "0.9rem",
    background: loading
      ? "rgba(255,255,255,0.1)"
      : "linear-gradient(90deg, #1DB954 0%, #FF0000 100%)",
    color: loading ? "#888" : "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "1rem",
    fontWeight: "800",
    cursor: loading ? "not-allowed" : "pointer",
    letterSpacing: "0.05em",
    transition: "opacity 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
  }),
  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTop: "2px solid #fff",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
    display: "inline-block",
  },
};

function PlaylistGenerator({ blendCode, setStatus, onGenerated }) {
  const [loading, setLoading] = useState(false);

  const generate = () => {
    if (!blendCode) {
      alert("Create or join a blend session first.");
      return;
    }
    setLoading(true);
    axios
      .post(`${API_BASE}/blend/generate`, { blend_code: blendCode })
      .then((res) => {
        setStatus(res.data);
        if (onGenerated) onGenerated();
      })
      .catch((err) => {
        const detail = err?.response?.data?.detail;
        alert("Error generating playlist: " + (detail || err.message));
      })
      .finally(() => setLoading(false));
  };

  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <button
        style={s.generateBtn(loading)}
        onClick={generate}
        disabled={loading}
      >
        {loading ? (
          <>
            <span style={s.spinner} /> Generating your blend…
          </>
        ) : (
          "✨ Generate Blend Playlist"
        )}
      </button>
    </>
  );
}

export default PlaylistGenerator;
