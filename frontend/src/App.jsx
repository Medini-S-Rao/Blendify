import React, { useState, useEffect } from "react";
import LoginButtons from "./LoginButtons";
import PlaylistGenerator from "./PlaylistGenerator";
import ResultsView from "./ResultsView";
import axios from "axios";

const API_BASE = "http://localhost:8000";
axios.defaults.withCredentials = true;

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #0f3460 100%)",
    color: "#fff",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: "0",
    margin: "0",
  },
  container: {
    maxWidth: "680px",
    margin: "0 auto",
    padding: "2rem 1.5rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "2rem",
  },
  title: {
    fontSize: "2.2rem",
    fontWeight: "800",
    background: "linear-gradient(90deg, #1DB954, #FF0000)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    margin: "0 0 0.3rem",
  },
  subtitle: {
    color: "#aaa",
    fontSize: "0.95rem",
    margin: 0,
  },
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
  row: {
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
  },
  inputCode: {
    flex: 1,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "8px",
    padding: "0.6rem 0.9rem",
    color: "#fff",
    fontSize: "1rem",
    letterSpacing: "0.1em",
    outline: "none",
  },
  btnPrimary: {
    background: "linear-gradient(90deg, #1DB954, #17a84a)",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    padding: "0.6rem 1.2rem",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "0.9rem",
    whiteSpace: "nowrap",
  },
  btnSecondary: {
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "8px",
    padding: "0.6rem 1.1rem",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "0.9rem",
    whiteSpace: "nowrap",
  },
  codeBadge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "8px",
    padding: "0.4rem 1rem",
    fontFamily: "monospace",
    fontSize: "1.4rem",
    letterSpacing: "0.2em",
    fontWeight: "700",
    marginRight: "0.75rem",
  },
  statusRow: {
    display: "flex",
    gap: "1rem",
    marginTop: "0.75rem",
    flexWrap: "wrap",
  },
  statusPill: (connected) => ({
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    background: connected ? "rgba(29,185,84,0.15)" : "rgba(255,255,255,0.06)",
    border: `1px solid ${connected ? "#1DB954" : "rgba(255,255,255,0.15)"}`,
    borderRadius: "100px",
    padding: "0.35rem 0.85rem",
    fontSize: "0.85rem",
    fontWeight: "600",
    color: connected ? "#1DB954" : "#888",
  }),
  dot: (connected) => ({
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: connected ? "#1DB954" : "#555",
  }),
  divider: {
    border: "none",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    margin: "1rem 0",
  },
  infoBox: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "10px",
    padding: "1rem",
    fontSize: "0.88rem",
    color: "#ccc",
    lineHeight: "1.6",
  },
};

function App() {
  const [blendCode, setBlendCode] = useState("");
  const [sessionInfo, setSessionInfo] = useState(null);
  const [manualCode, setManualCode] = useState("");
  const [creating, setCreating] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = (params.get("blend") || "").trim().toUpperCase();
    if (code) {
      setBlendCode(code);
      setManualCode(code);
    }
  }, []);

  const refreshBlendSession = (code) => {
    if (!code) return;
    axios
      .get(`${API_BASE}/blend/session/${code}`)
      .then((res) => {
        setSessionInfo(res.data);
        if (res.data?.result) {
          setStatus(res.data.result);
        }
      })
      .catch(() => {
        setSessionInfo(null);
      });
  };

  useEffect(() => {
    if (blendCode) {
      refreshBlendSession(blendCode);
      return;
    }

    // Fallback for legacy single-session mode.
    axios
      .get(`${API_BASE}/blend/status`)
      .then((res) => {
        setStatus(res.data);
      })
      .catch(() => {});
  }, [blendCode]);

  const createSession = () => {
    setCreating(true);
    axios
      .post(`${API_BASE}/blend/session`, {
        frontend_base: window.location.origin,
      })
      .then((res) => {
        const code = res.data?.blend_code;
        if (!code) return;
        setBlendCode(code);
        setManualCode(code);
        window.history.replaceState({}, "", `/?blend=${code}`);
        refreshBlendSession(code);
      })
      .catch((err) => {
        alert("Failed to create blend session: " + err.message);
      })
      .finally(() => setCreating(false));
  };

  const joinByCode = () => {
    const code = manualCode.trim().toUpperCase();
    if (!code) return;
    setBlendCode(code);
    window.history.replaceState({}, "", `/?blend=${code}`);
    refreshBlendSession(code);
  };

  const copyInviteLink = async () => {
    if (!blendCode) return;
    const url = `${window.location.origin}/?blend=${blendCode}`;
    try {
      await navigator.clipboard.writeText(url);
      alert("Invite link copied!");
    } catch {
      alert("Could not copy link. Share this URL: " + url);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>🎵 Blend</h1>
          <p style={styles.subtitle}>
            Mix Spotify &amp; YouTube Music into one playlist
          </p>
        </div>

        {/* Step 1 — Session */}
        <div style={styles.card}>
          <p style={styles.sectionTitle}>Step 1 — Create or Join a Session</p>
          <div style={styles.row}>
            <button
              style={styles.btnPrimary}
              onClick={createSession}
              disabled={creating}
            >
              {creating ? "Creating…" : "+ New Session"}
            </button>
            <span style={{ color: "#666", fontSize: "0.85rem" }}>or</span>
            <input
              style={styles.inputCode}
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value.toUpperCase())}
              placeholder="Paste blend code…"
              maxLength={8}
            />
            <button style={styles.btnSecondary} onClick={joinByCode}>
              Join
            </button>
          </div>

          {blendCode && (
            <>
              <hr style={styles.divider} />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                }}
              >
                <span style={styles.codeBadge}>{blendCode}</span>
                <button style={styles.btnSecondary} onClick={copyInviteLink}>
                  📋 Copy Invite Link
                </button>
              </div>
              <div style={styles.statusRow}>
                <div style={styles.statusPill(sessionInfo?.has_spotify)}>
                  <span style={styles.dot(sessionInfo?.has_spotify)} />
                  Spotify {sessionInfo?.has_spotify ? "Connected" : "Waiting"}
                </div>
                <div style={styles.statusPill(sessionInfo?.has_youtube)}>
                  <span style={styles.dot(sessionInfo?.has_youtube)} />
                  YouTube {sessionInfo?.has_youtube ? "Connected" : "Waiting"}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Step 2 — Auth */}
        {blendCode && (
          <div style={styles.card}>
            <p style={styles.sectionTitle}>Step 2 — Connect Accounts</p>
            <LoginButtons blendCode={blendCode} />
          </div>
        )}

        {/* Multi-device instructions */}
        {blendCode && !sessionInfo?.ready && (
          <div style={styles.infoBox}>
            <strong style={{ color: "#fff" }}>
              📱 Using two different devices?
            </strong>
            <ol style={{ margin: "0.5rem 0 0", paddingLeft: "1.2rem" }}>
              <li>Person A (Spotify user): already on this page ✅</li>
              <li>
                Person B (YouTube user): share the invite link or the code{" "}
                <strong style={{ color: "#fff", letterSpacing: "0.1em" }}>
                  {blendCode}
                </strong>
              </li>
              <li>
                Person B opens the link and clicks{" "}
                <strong style={{ color: "#FF0000" }}>Login with Google</strong>
              </li>
              <li>
                Once both pills above show{" "}
                <span style={{ color: "#1DB954" }}>Connected</span>, click
                Generate below
              </li>
            </ol>
          </div>
        )}

        {/* Step 3 — Generate */}
        {blendCode && (
          <div style={styles.card}>
            <p style={styles.sectionTitle}>Step 3 — Generate Blend</p>
            <PlaylistGenerator
              blendCode={blendCode}
              setStatus={setStatus}
              onGenerated={() => refreshBlendSession(blendCode)}
            />
          </div>
        )}

        {/* Results */}
        {status && <ResultsView status={status} />}
      </div>
    </div>
  );
}

export default App;
