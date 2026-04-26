import { useState, useRef, useEffect } from "react";

// 🎬 PUT YOUR VIDEO FILE IN: src/assets/birthday-wish.mp4
// Then it will automatically show here
const VIDEO_SRC = "/birthday-wish.mp4"; // place your video in the /public folder

const confettiColors = [
  "#FFD700", "#F4A7B9", "#FFF5F7", "#4A0E1E",
  "#FF6B9D", "#FFB347", "#C8A2C8", "#FF85A1",
];

function Confetti({ active }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!active) return;
    const newPieces = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      size: Math.random() * 8 + 4,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 3,
      rotation: Math.random() * 360,
      shape: Math.random() > 0.5 ? "circle" : "rect",
      drift: (Math.random() - 0.5) * 200,
    }));
    setPieces(newPieces);
    const t = setTimeout(() => setPieces([]), 7000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 100, overflow: "hidden" }}>
      {pieces.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: "-20px",
            width: p.shape === "circle" ? p.size : p.size * 0.6,
            height: p.shape === "circle" ? p.size : p.size * 1.4,
            borderRadius: p.shape === "circle" ? "50%" : 2,
            background: p.color,
            animation: `confettiFall ${p.duration}s ${p.delay}s ease-in forwards`,
            transform: `rotate(${p.rotation}deg)`,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  );
}

function FloatingHeart({ style }) {
  return (
    <div style={{ position: "absolute", fontSize: 18, pointerEvents: "none", animation: "heartFloat 4s ease-in-out infinite", ...style }}>
      💗
    </div>
  );
}

export default function FinalePage({ onBack }) {
  const [phase, setPhase] = useState("reveal"); // reveal → message → video → end
  const [confettiActive, setConfettiActive] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const [hearts, setHearts] = useState([]);
  const videoRef = useRef(null);

  // Trigger confetti on mount
  useEffect(() => {
    const t = setTimeout(() => setConfettiActive(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (confettiActive) {
      const t = setTimeout(() => setConfettiActive(false), 100);
      return () => clearTimeout(t);
    }
  }, [confettiActive]);

  const addFloatingHeart = (e) => {
    const id = Date.now() + Math.random();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setHearts(prev => [...prev, { id, x, y }]);
    setTimeout(() => setHearts(prev => prev.filter(h => h.id !== id)), 2000);
  };

  const playVideo = () => {
    setPhase("video");
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
        setVideoPlaying(true);
      }
    }, 300);
  };

  const handleVideoEnd = () => {
    setVideoPlaying(false);
    setVideoEnded(true);
    setPhase("end");
    setConfettiActive(true);
  };

  return (
    <div style={styles.page} onClick={addFloatingHeart}>
      <Confetti active={confettiActive} />

      {/* Grain */}
      <div style={styles.grain} />

      {/* Background orbs */}
      <div style={{ ...styles.orb, width: 500, height: 500, top: -100, left: -150, background: "radial-gradient(circle, rgba(74,14,30,0.5) 0%, transparent 70%)" }} />
      <div style={{ ...styles.orb, width: 400, height: 400, bottom: -80, right: -100, background: "radial-gradient(circle, rgba(244,167,185,0.12) 0%, transparent 70%)" }} />
      <div style={{ ...styles.orb, width: 300, height: 300, top: "40%", left: "50%", background: "radial-gradient(circle, rgba(255,215,0,0.06) 0%, transparent 70%)" }} />

      {/* Floating click hearts */}
      {hearts.map(h => (
        <div key={h.id} style={{ position: "absolute", left: h.x, top: h.y, fontSize: 22, pointerEvents: "none", animation: "clickHeart 1.8s ease-out forwards", zIndex: 20 }}>
          💕
        </div>
      ))}

      {/* ── PHASE: REVEAL / MESSAGE ── */}
      {(phase === "reveal" || phase === "message") && (
        <div style={styles.centreWrap}>

          {/* Film badge */}
          <div style={styles.filmBadge}>
            <span style={styles.filmDot} />
            FINAL FRAME
            <span style={styles.filmDot} />
          </div>

          {/* Big title */}
          <div style={styles.titleBlock}>
            <p style={styles.eyebrow}>for you, always —</p>
            <h1 style={styles.mainTitle}>Happy Birthday</h1>
            <h2 style={styles.nameTitle}>Shubham 🎂</h2>
          </div>

          {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerHeart}>♥</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Message card */}
          <div style={styles.messageCard}>
            <p style={styles.quoteTop}>"</p>
            <p style={styles.messageText}>
              Every single day with you is a gift I didn't know I deserved.
              You make ordinary moments extraordinary just by being in them.
              Today's your day — and I hope it feels as magical as you make me feel
              every single day. I love you more than words, more than pages,
              more than any film reel could ever hold. 🎞️
            </p>
            <p style={styles.quoteBottom}>"</p>
            <p style={styles.signoff}>— with all my love, always 💝</p>
          </div>

          {/* Video CTA */}
          <div style={styles.videoTeaser}>
            <p style={styles.videoTeaserText}>I recorded something just for you...</p>
            <button
              style={styles.playBtn}
              onClick={(e) => { e.stopPropagation(); playVideo(); }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.06)"; e.currentTarget.style.boxShadow = "0 0 50px rgba(255,215,0,0.6), 0 0 0 1px rgba(255,215,0,0.8)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(255,215,0,0.35), 0 0 0 1px rgba(255,215,0,0.5)"; }}
            >
              <div style={styles.playIcon}>▶</div>
              <div>
                <div style={styles.playBtnLabel}>Watch My Wish</div>
                <div style={styles.playBtnSub}>tap to play 🎥</div>
              </div>
            </button>
          </div>

          {/* Floating hearts decoration */}
          <FloatingHeart style={{ top: 60, left: "8%", animationDelay: "0s", fontSize: 24 }} />
          <FloatingHeart style={{ top: 120, right: "10%", animationDelay: "1.2s", fontSize: 16 }} />
          <FloatingHeart style={{ bottom: 200, left: "12%", animationDelay: "2s", fontSize: 20 }} />
          <FloatingHeart style={{ bottom: 240, right: "8%", animationDelay: "0.7s", fontSize: 14 }} />

          {/* Back button */}
          <button
            style={styles.backBtn}
            onClick={(e) => { e.stopPropagation(); onBack(); }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#FFD700"; e.currentTarget.style.color = "#FFD700"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.color = "rgba(255,245,247,0.5)"; }}
          >
            ← Our Story
          </button>
        </div>
      )}

      {/* ── PHASE: VIDEO ── */}
      {(phase === "video" || phase === "end") && (
        <div style={styles.videoWrap}>

          {phase !== "end" && (
            <p style={styles.videoLabel}>
              🎬 &nbsp; A message from me to you
            </p>
          )}

          {/* Video player */}
          <div style={styles.videoFrame}>
            {/* Film corner marks */}
            <div style={{ ...styles.vCorner, top: -2, left: -2 }} />
            <div style={{ ...styles.vCorner, top: -2, right: -2, transform: "rotate(90deg)" }} />
            <div style={{ ...styles.vCorner, bottom: -2, left: -2, transform: "rotate(-90deg)" }} />
            <div style={{ ...styles.vCorner, bottom: -2, right: -2, transform: "rotate(180deg)" }} />

            <video
              ref={videoRef}
              src={VIDEO_SRC}
              style={styles.video}
              onEnded={handleVideoEnd}
              controls={videoPlaying || videoEnded}
              playsInline
            />

            {!videoPlaying && !videoEnded && (
              <div
                style={styles.videoOverlay}
                onClick={(e) => { e.stopPropagation(); if (videoRef.current) { videoRef.current.play(); setVideoPlaying(true); } }}
              >
                <div style={styles.bigPlayBtn}>▶</div>
                <p style={styles.overlayText}>tap to play</p>
              </div>
            )}
          </div>

          {/* After video ends */}
          {phase === "end" && (
            <div style={styles.endBlock}>
              <div style={styles.endEmojis}>🎂 💝 🌹 ✨ 🎉</div>
              <h2 style={styles.endTitle}>Happy Birthday, my love 💌</h2>
              <p style={styles.endSub}>You deserve all the love in the world — and more.</p>
              <div style={styles.endActions}>
                <button
                  style={styles.replayBtn}
                  onClick={(e) => { e.stopPropagation(); if (videoRef.current) { videoRef.current.currentTime = 0; videoRef.current.play(); setVideoEnded(false); setVideoPlaying(true); setPhase("video"); } }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(255,215,0,0.15)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(255,215,0,0.05)"}
                >
                  ↺ Watch Again
                </button>
                <button
                  style={styles.fromStartBtn}
                  onClick={(e) => { e.stopPropagation(); onBack(); }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(244,167,185,0.15)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(244,167,185,0.05)"}
                >
                  ← From the Start 🎞️
                </button>
              </div>
            </div>
          )}

          {phase === "video" && (
            <button
              style={styles.backBtn}
              onClick={(e) => { e.stopPropagation(); setPhase("reveal"); setVideoPlaying(false); }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#FFD700"; e.currentTarget.style.color = "#FFD700"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.color = "rgba(255,245,247,0.5)"; }}
            >
              ← Back to message
            </button>
          )}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Special+Elite&family=Lato:wght@300;400&display=swap');

        @keyframes confettiFall {
          0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg) translateX(var(--drift, 0px)); opacity: 0; }
        }
        @keyframes heartFloat {
          0%   { opacity: 0; transform: translateY(0) scale(0.5); }
          20%  { opacity: 1; transform: translateY(-10px) scale(1.1); }
          100% { opacity: 0; transform: translateY(-80px) scale(0.8); }
        }
        @keyframes clickHeart {
          0%   { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(-70px) scale(1.4); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 30px rgba(255,215,0,0.35), 0 0 0 1px rgba(255,215,0,0.5); }
          50%       { box-shadow: 0 0 50px rgba(255,215,0,0.55), 0 0 0 1px rgba(255,215,0,0.8); }
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { cursor: pointer; border: none; outline: none; font-family: inherit; }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #1a0a05 0%, #2d1005 30%, #1a0a14 60%, #0d0508 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Lato', sans-serif",
    position: "relative",
    overflow: "hidden",
    cursor: "default",
  },
  grain: {
    position: "fixed",
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.4,
    pointerEvents: "none",
    zIndex: 0,
  },
  orb: {
    position: "absolute",
    borderRadius: "50%",
    pointerEvents: "none",
    zIndex: 0,
  },

  /* Centre wrap */
  centreWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 0,
    padding: "40px 24px",
    maxWidth: 600,
    width: "100%",
    zIndex: 2,
    position: "relative",
    animation: "fadeUp 0.8s ease both",
  },

  filmBadge: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontFamily: "'Special Elite', cursive",
    fontSize: 10,
    letterSpacing: 5,
    color: "rgba(255,215,0,0.6)",
    marginBottom: 24,
    textTransform: "uppercase",
  },
  filmDot: {
    display: "inline-block",
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#FFD700",
    opacity: 0.5,
  },

  titleBlock: {
    textAlign: "center",
    marginBottom: 24,
  },
  eyebrow: {
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontSize: 14,
    color: "rgba(244,167,185,0.7)",
    letterSpacing: 2,
    marginBottom: 8,
  },
  mainTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(36px, 8vw, 68px)",
    fontWeight: 700,
    color: "#FFF5F7",
    letterSpacing: 1,
    lineHeight: 1.1,
    textShadow: "0 0 60px rgba(255,215,0,0.2)",
  },
  nameTitle: {
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontSize: "clamp(24px, 5vw, 42px)",
    fontWeight: 400,
    color: "#FFD700",
    letterSpacing: 2,
    textShadow: "0 0 30px rgba(255,215,0,0.4)",
    marginTop: 4,
  },

  divider: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    width: "60%",
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.4), transparent)",
  },
  dividerHeart: {
    color: "#F4A7B9",
    fontSize: 14,
  },

  messageCard: {
    background: "linear-gradient(135deg, rgba(74,14,30,0.5) 0%, rgba(20,8,15,0.7) 100%)",
    border: "1px solid rgba(255,215,0,0.2)",
    borderRadius: 4,
    padding: "28px 32px",
    textAlign: "center",
    position: "relative",
    marginBottom: 28,
    backdropFilter: "blur(12px)",
    boxShadow: "inset 0 1px 0 rgba(255,215,0,0.08)",
  },
  quoteTop: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 56,
    color: "rgba(255,215,0,0.2)",
    lineHeight: 0.5,
    marginBottom: 12,
  },
  quoteBottom: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 56,
    color: "rgba(255,215,0,0.2)",
    lineHeight: 0.2,
    marginTop: 8,
  },
  messageText: {
    fontFamily: "'Lato', sans-serif",
    fontWeight: 300,
    fontSize: "clamp(13px, 2vw, 15px)",
    color: "rgba(255,245,247,0.82)",
    lineHeight: 2,
    letterSpacing: 0.4,
  },
  signoff: {
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontSize: 13,
    color: "rgba(244,167,185,0.7)",
    marginTop: 16,
    letterSpacing: 1,
  },

  videoTeaser: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 14,
    marginBottom: 32,
  },
  videoTeaserText: {
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontSize: 14,
    color: "rgba(244,167,185,0.7)",
    letterSpacing: 1,
  },
  playBtn: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    background: "rgba(255,215,0,0.05)",
    border: "1px solid rgba(255,215,0,0.5)",
    padding: "14px 28px",
    borderRadius: 4,
    color: "#FFF5F7",
    cursor: "pointer",
    transition: "all 0.25s ease",
    animation: "glowPulse 2.5s ease-in-out infinite",
  },
  playIcon: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "rgba(255,215,0,0.15)",
    border: "1px solid rgba(255,215,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
    color: "#FFD700",
    flexShrink: 0,
  },
  playBtnLabel: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 14,
    letterSpacing: 2,
    color: "#FFD700",
    textTransform: "uppercase",
  },
  playBtnSub: {
    fontSize: 11,
    color: "rgba(255,245,247,0.4)",
    marginTop: 2,
  },

  backBtn: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 11,
    letterSpacing: 3,
    color: "rgba(255,245,247,0.5)",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.2)",
    padding: "8px 20px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    textTransform: "uppercase",
  },

  /* Video phase */
  videoWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 20,
    padding: "40px 24px",
    maxWidth: 680,
    width: "100%",
    zIndex: 2,
    animation: "fadeUp 0.6s ease both",
  },
  videoLabel: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 12,
    letterSpacing: 3,
    color: "rgba(255,215,0,0.6)",
    textTransform: "uppercase",
  },
  videoFrame: {
    width: "100%",
    maxWidth: 560,
    position: "relative",
    border: "1px solid rgba(255,215,0,0.25)",
    background: "#000",
    boxShadow: "0 0 80px rgba(74,14,30,0.8)",
  },
  vCorner: {
    position: "absolute",
    width: 18,
    height: 18,
    borderTop: "2px solid rgba(255,215,0,0.7)",
    borderLeft: "2px solid rgba(255,215,0,0.7)",
    zIndex: 3,
  },
  video: {
    width: "100%",
    display: "block",
    maxHeight: "60vh",
    objectFit: "cover",
    background: "#000",
  },
  videoOverlay: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(0,0,0,0.5)",
    cursor: "pointer",
    gap: 10,
  },
  bigPlayBtn: {
    width: 64,
    height: 64,
    borderRadius: "50%",
    background: "rgba(255,215,0,0.15)",
    border: "2px solid rgba(255,215,0,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 26,
    color: "#FFD700",
  },
  overlayText: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 11,
    letterSpacing: 3,
    color: "rgba(255,215,0,0.6)",
    textTransform: "uppercase",
  },

  /* End block */
  endBlock: {
    textAlign: "center",
    animation: "fadeUp 0.7s ease both",
  },
  endEmojis: {
    fontSize: 28,
    letterSpacing: 8,
    marginBottom: 12,
  },
  endTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(22px, 4vw, 34px)",
    fontWeight: 700,
    color: "#FFF5F7",
    marginBottom: 8,
  },
  endSub: {
    fontFamily: "'Lato', sans-serif",
    fontWeight: 300,
    fontSize: 14,
    color: "rgba(244,167,185,0.7)",
    letterSpacing: 0.5,
    marginBottom: 24,
  },
  endActions: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
  },
  replayBtn: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 12,
    letterSpacing: 2,
    color: "#FFD700",
    background: "rgba(255,215,0,0.05)",
    border: "1px solid rgba(255,215,0,0.4)",
    padding: "10px 22px",
    cursor: "pointer",
    transition: "background 0.2s ease",
    textTransform: "uppercase",
  },
  fromStartBtn: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 12,
    letterSpacing: 2,
    color: "#F4A7B9",
    background: "rgba(244,167,185,0.05)",
    border: "1px solid rgba(244,167,185,0.3)",
    padding: "10px 22px",
    cursor: "pointer",
    transition: "background 0.2s ease",
    textTransform: "uppercase",
  },
};
