import { useState, useEffect, useRef } from "react";
import photo2 from "./images/us4.jpg";
import photo4 from "./images/us2.jpg";   
import photo6 from "./images/us3.jpg";   
import photo8 from "./images/us5.jpg";   

const timelineData = [
  {
    id: 1,
    date: "Day One 💫",
    title: "The Beginning",
    description: "The day everything changed. You walked in and somehow the whole world felt a little warmer. I didn't know it yet, but this was the start of my favourite story.",
    emoji: "🌟",
    hasPhoto: true,
    photoSrc: photo2,
  },
  {
    id: 2,
    date: "Month 1 🌸",
    title: "First Everything",
    description: "First late-night talks, first silly fights, first time I realised I could say anything to you. Every 'first' with you felt like discovering something I didn't know I needed.",
    emoji: "🌷",
    hasPhoto: true,
    photoSrc: photo4,
  },
  {
    id: 3,
    date: "That One Day ☀️",
    title: "When I Knew",
    description: "There was this one ordinary moment — you were laughing at something silly — and I thought: yeah. It's you. It's always going to be you.",
    emoji: "💛",
    hasPhoto: false,
    photoSrc: null,
  },
  {
    id: 4,
    date: "Our Emo-Trip 🗺️",
    title: "Emotional Adventures Together",
    description: "Getting lost together and somehow that being the best part. You make every place feel like home and our meeting feel like it was always the plan.",
    emoji: "✈️",
    hasPhoto: false,
    photoSrc: null,
  },
  {
    id: 5,
    date: "The Hard Days 🌧️",
    title: "Still Here",
    description: "We've had storms too. But every time, we found our way back. You've seen me at my worst and somehow loved me even more. That's the part I'm most grateful for.",
    emoji: "🌈",
    hasPhoto: true,
    photoSrc: photo6,
  },
  {
    id: 6,
    date: "Late Nights 🌙",
    title: "2 AM Conversations",
    description: "The calls that were supposed to be 10 minutes and lasted till one of us is asleep. Your voice is my favourite sound and your thoughts are my favourite place to live.",
    emoji: "🌙",
    hasPhoto: false,
    photoSrc: null,
  },
  {
    id: 7,
    date: "Milestones 🎓",
    title: "Growing Together",
    description: "Watching you chase your dreams has been one of the greatest privileges of my life. I've been your biggest fan from day one and I always will be.",
    emoji: "🏆",
    hasPhoto: false,
    photoSrc: null,
  },
  {
    id: 8,
    date: "Today 🎂",
    title: "Here We Are",
    description: "Another year around the sun with you. Every chapter with you is my favourite — and I can't wait for everything that's still to come. Happy Birthday, my love. 🎀",
    emoji: "💝",
    hasPhoto: true,
    photoSrc: photo8,
  },
];

const REEL_HOLE_COUNT = 7;

export default function TimelinePage({ onNext, onBack }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState(null);
  const [filmOffset, setFilmOffset] = useState(0);
  const [cardVisible, setCardVisible] = useState(true);
  const autoRef = useRef(null);

  const total = timelineData.length;

  const goTo = (index, dir) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setCardVisible(false);

    const frameStep = 100 / total;
    setFilmOffset((prev) => prev + (dir === "next" ? -frameStep : frameStep));

    setTimeout(() => {
      setActiveIndex(index);
      setCardVisible(true);
      setTimeout(() => {
        setIsAnimating(false);
        setDirection(null);
      }, 400);
    }, 350);
  };

  const next = () => goTo((activeIndex + 1) % total, "next");
  const prev = () => goTo((activeIndex - 1 + total) % total, "prev");

  useEffect(() => {
    autoRef.current = setInterval(next, 5000);
    return () => clearInterval(autoRef.current);
  }, [activeIndex, isAnimating]);

  const resetAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(next, 5000);
  };

  const handleNext = () => { next(); resetAuto(); };
  const handlePrev = () => { prev(); resetAuto(); };

  const current = timelineData[activeIndex];

  return (
    <div style={styles.page}>
      {/* Grain overlay */}
      <div style={styles.grain} />

      {/* Floating dust particles */}
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{ ...styles.dust, ...getDustStyle(i) }} />
      ))}

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.directorTag}>OUR STORY</div>
        <h1 style={styles.title}>The Film of Us</h1>
        <p style={styles.subtitle}>every frame, a memory worth keeping</p>
      </div>

      {/* Film Reel Strip — top */}
      <FilmStrip offset={filmOffset} position="top" />

      {/* Main Stage */}
      <div style={styles.stage}>
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          style={styles.navBtn}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,215,0,0.2)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
        >
          ‹
        </button>

        {/* Card */}
        <div
          style={{
            ...styles.cardOuter,
            opacity: cardVisible ? 1 : 0,
            transform: cardVisible
              ? "translateY(0) scale(1)"
              : direction === "next"
              ? "translateY(20px) scale(0.97)"
              : "translateY(-20px) scale(0.97)",
            transition: "opacity 0.35s ease, transform 0.35s ease",
          }}
        >
          {/* Film frame corners */}
          <div style={{ ...styles.corner, top: 8, left: 8 }} />
          <div style={{ ...styles.corner, top: 8, right: 8, transform: "rotate(90deg)" }} />
          <div style={{ ...styles.corner, bottom: 8, left: 8, transform: "rotate(-90deg)" }} />
          <div style={{ ...styles.corner, bottom: 8, right: 8, transform: "rotate(180deg)" }} />

          {/* Frame number */}
          <div style={styles.frameNumber}>FRAME {String(activeIndex + 1).padStart(2, "0")}</div>

          {/* Photo or illustration */}
          {current.hasPhoto ? (
            <div style={styles.photoFrame}>
              <img
                src={current.photoSrc}
                alt={current.title}
                style={styles.photo}
                onError={e => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <div style={{ ...styles.photoPlaceholder, display: "none" }}>
                <span style={{ fontSize: 40 }}>{current.emoji}</span>
                <span style={styles.photoHint}>Add your photo here ✨</span>
              </div>
            </div>
          ) : (
            <div style={styles.illustrationBox}>
              <div style={styles.illustrationEmoji}>{current.emoji}</div>
              <div style={styles.illustrationRing} />
            </div>
          )}

          {/* Content */}
          <div style={styles.cardContent}>
            <div style={styles.dateBadge}>{current.date}</div>
            <h2 style={styles.cardTitle}>{current.title}</h2>
            <p style={styles.cardText}>{current.description}</p>
          </div>

          {/* Exposure lines */}
          <div style={styles.exposureLine} />
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          style={styles.navBtn}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,215,0,0.2)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.06)"}
        >
          ›
        </button>
      </div>

      {/* Film Reel Strip — bottom */}
      <FilmStrip offset={filmOffset} position="bottom" />

      {/* Dot indicators */}
      <div style={styles.dots}>
        {timelineData.map((_, i) => (
          <button
            key={i}
            onClick={() => { goTo(i, i > activeIndex ? "next" : "prev"); resetAuto(); }}
            style={{
              ...styles.dot,
              background: i === activeIndex ? "#FFD700" : "rgba(255,255,255,0.25)",
              transform: i === activeIndex ? "scale(1.4)" : "scale(1)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>

      {/* Navigation buttons */}
      <div style={styles.pageNav}>
        <button
          style={styles.pageBtn}
          onClick={onBack}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.borderColor = "#FFD700"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; }}
        >
          ← Gifts
        </button>
        <button
          style={{ ...styles.pageBtn, ...styles.pageBtnGold }}
          onClick={onNext}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 0 30px rgba(255,215,0,0.6)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 0 16px rgba(255,215,0,0.3)"; }}
        >
          The Finale ✨
        </button>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Special+Elite&family=Lato:wght@300;400&display=swap');
        @keyframes dustFloat {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.3; }
          100% { transform: translateY(-120px) translateX(30px); opacity: 0; }
        }
        @keyframes filmSlide {
          0% { background-position: 0 0; }
          100% { background-position: 100px 0; }
        }
        @keyframes reelSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes ringPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.15; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.3; }
        }
        button { cursor: pointer; border: none; outline: none; font-family: inherit; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>
    </div>
  );
}

function FilmStrip({ offset, position }) {
  const holes = [...Array(REEL_HOLE_COUNT)];
  const frames = [...Array(8)];

  return (
    <div style={{ ...styles.filmStrip, ...(position === "top" ? styles.filmTop : styles.filmBottom) }}>
      <div style={{ display: "flex", alignItems: "center", height: "100%", width: "100%", overflow: "hidden" }}>
        {/* Holes */}
        <div style={styles.holeRow}>
          {holes.map((_, i) => (
            <div key={i} style={styles.hole} />
          ))}
        </div>

        {/* Film frames */}
        <div
          style={{
            ...styles.framesRow,
            transform: `translateX(${offset % 100}px)`,
            transition: "transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)",
          }}
        >
          {frames.map((_, i) => (
            <div key={i} style={styles.filmFrameThumb}>
              <div style={styles.filmThumbInner} />
            </div>
          ))}
        </div>

        {/* Holes right */}
        <div style={styles.holeRow}>
          {holes.map((_, i) => (
            <div key={i} style={styles.hole} />
          ))}
        </div>
      </div>
    </div>
  );
}

function getDustStyle(i) {
  const positions = [
    { left: "10%", top: "20%", animationDelay: "0s", animationDuration: "4s" },
    { left: "25%", top: "60%", animationDelay: "1s", animationDuration: "5s" },
    { left: "45%", top: "15%", animationDelay: "2s", animationDuration: "3.5s" },
    { left: "70%", top: "40%", animationDelay: "0.5s", animationDuration: "6s" },
    { left: "85%", top: "25%", animationDelay: "1.5s", animationDuration: "4.5s" },
    { left: "15%", top: "75%", animationDelay: "3s", animationDuration: "5.5s" },
    { left: "55%", top: "80%", animationDelay: "0.8s", animationDuration: "4s" },
    { left: "90%", top: "65%", animationDelay: "2.2s", animationDuration: "3s" },
    { left: "35%", top: "45%", animationDelay: "1.8s", animationDuration: "5s" },
    { left: "65%", top: "85%", animationDelay: "0.3s", animationDuration: "4.8s" },
    { left: "5%", top: "50%", animationDelay: "2.7s", animationDuration: "3.8s" },
    { left: "78%", top: "10%", animationDelay: "1.2s", animationDuration: "5.2s" },
  ];
  return positions[i] || {};
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #1a0a05 0%, #2d1005 30%, #1a0a14 60%, #0d0508 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "'Lato', sans-serif",
    position: "relative",
    overflow: "hidden",
    paddingBottom: 40,
  },
  grain: {
    position: "fixed",
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
    opacity: 0.4,
    pointerEvents: "none",
    zIndex: 0,
  },
  dust: {
    position: "absolute",
    width: 3,
    height: 3,
    borderRadius: "50%",
    background: "rgba(255,215,0,0.5)",
    animation: "dustFloat linear infinite",
    pointerEvents: "none",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    paddingTop: 40,
    paddingBottom: 16,
    zIndex: 2,
    position: "relative",
  },
  directorTag: {
    display: "inline-block",
    fontFamily: "'Special Elite', cursive",
    fontSize: 11,
    letterSpacing: 6,
    color: "#FFD700",
    border: "1px solid rgba(255,215,0,0.4)",
    padding: "4px 16px",
    marginBottom: 12,
    textTransform: "uppercase",
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(28px, 5vw, 48px)",
    fontWeight: 700,
    color: "#FFF5F7",
    letterSpacing: 2,
    marginBottom: 6,
    textShadow: "0 0 40px rgba(255,215,0,0.2)",
  },
  subtitle: {
    fontFamily: "'Playfair Display', serif",
    fontStyle: "italic",
    fontSize: 13,
    color: "rgba(244,167,185,0.7)",
    letterSpacing: 2,
  },
  filmStrip: {
    width: "100%",
    height: 56,
    background: "#0d0508",
    borderTop: "2px solid rgba(255,215,0,0.15)",
    borderBottom: "2px solid rgba(255,215,0,0.15)",
    zIndex: 2,
    position: "relative",
    overflow: "hidden",
  },
  filmTop: { marginBottom: 0 },
  filmBottom: { marginTop: 0 },
  holeRow: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    padding: "8px 10px",
    flexShrink: 0,
  },
  hole: {
    width: 12,
    height: 10,
    borderRadius: 3,
    background: "rgba(255,215,0,0.12)",
    border: "1px solid rgba(255,215,0,0.3)",
    flexShrink: 0,
  },
  framesRow: {
    display: "flex",
    gap: 4,
    flex: 1,
    height: "100%",
    alignItems: "center",
    padding: "6px 0",
    willChange: "transform",
  },
  filmFrameThumb: {
    flexShrink: 0,
    width: 60,
    height: 40,
    border: "1px solid rgba(255,215,0,0.2)",
    background: "rgba(74,14,30,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  filmThumbInner: {
    width: "70%",
    height: "70%",
    background: "rgba(255,215,0,0.04)",
    border: "1px solid rgba(255,215,0,0.1)",
  },
  stage: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(12px, 3vw, 32px)",
    padding: "24px 20px",
    zIndex: 2,
    width: "100%",
    maxWidth: 760,
    justifyContent: "center",
  },
  navBtn: {
    width: 48,
    height: 48,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,215,0,0.3)",
    color: "#FFD700",
    fontSize: 28,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    cursor: "pointer",
    transition: "background 0.2s ease",
    lineHeight: 1,
    paddingBottom: 2,
  },
  cardOuter: {
    flex: 1,
    maxWidth: 520,
    background: "linear-gradient(135deg, rgba(74,14,30,0.6) 0%, rgba(30,10,20,0.8) 100%)",
    border: "1px solid rgba(255,215,0,0.25)",
    borderRadius: 4,
    padding: "28px 28px 24px",
    position: "relative",
    backdropFilter: "blur(12px)",
    boxShadow: "0 0 60px rgba(74,14,30,0.8), inset 0 1px 0 rgba(255,215,0,0.1)",
  },
  corner: {
    position: "absolute",
    width: 16,
    height: 16,
    borderTop: "2px solid rgba(255,215,0,0.6)",
    borderLeft: "2px solid rgba(255,215,0,0.6)",
    zIndex: 3,
  },
  frameNumber: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 9,
    letterSpacing: 4,
    color: "rgba(255,215,0,0.4)",
    textAlign: "right",
    marginBottom: 16,
    textTransform: "uppercase",
  },
  photoFrame: {
    width: "100%",
    height: 200,
    border: "1px solid rgba(255,215,0,0.2)",
    marginBottom: 20,
    overflow: "hidden",
    position: "relative",
    background: "rgba(0,0,0,0.3)",
  },
  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    filter: "sepia(20%) contrast(1.05)",
    display: "block",
  },
  photoPlaceholder: {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    background: "rgba(74,14,30,0.3)",
  },
  photoHint: {
    fontFamily: "'Lato', sans-serif",
    fontSize: 12,
    color: "rgba(255,215,0,0.5)",
    letterSpacing: 1,
  },
  illustrationBox: {
    height: 140,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
    position: "relative",
  },
  illustrationEmoji: {
    fontSize: 64,
    zIndex: 2,
    position: "relative",
    filter: "drop-shadow(0 0 20px rgba(255,215,0,0.3))",
  },
  illustrationRing: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 100,
    height: 100,
    borderRadius: "50%",
    border: "1px solid rgba(255,215,0,0.15)",
    animation: "ringPulse 3s ease-in-out infinite",
    zIndex: 1,
  },
  cardContent: {
    textAlign: "center",
  },
  dateBadge: {
    display: "inline-block",
    fontFamily: "'Special Elite', cursive",
    fontSize: 10,
    letterSpacing: 3,
    color: "#FFD700",
    border: "1px solid rgba(255,215,0,0.3)",
    padding: "3px 12px",
    marginBottom: 10,
    background: "rgba(255,215,0,0.05)",
  },
  cardTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(18px, 3vw, 24px)",
    fontWeight: 700,
    color: "#FFF5F7",
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  cardText: {
    fontFamily: "'Lato', sans-serif",
    fontWeight: 300,
    fontSize: "clamp(13px, 2vw, 15px)",
    color: "rgba(255,245,247,0.75)",
    lineHeight: 1.8,
    letterSpacing: 0.3,
  },
  exposureLine: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.3), transparent)",
  },
  dots: {
    display: "flex",
    gap: 8,
    marginTop: 4,
    zIndex: 2,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    border: "none",
    cursor: "pointer",
    padding: 0,
  },
  pageNav: {
    display: "flex",
    gap: 16,
    marginTop: 28,
    zIndex: 2,
  },
  pageBtn: {
    fontFamily: "'Special Elite', cursive",
    fontSize: 13,
    letterSpacing: 2,
    color: "rgba(255,245,247,0.7)",
    background: "transparent",
    border: "1px solid rgba(255,255,255,0.25)",
    padding: "10px 24px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  pageBtnGold: {
    color: "#FFD700",
    border: "1px solid rgba(255,215,0,0.6)",
    background: "rgba(255,215,0,0.05)",
    boxShadow: "0 0 16px rgba(255,215,0,0.3)",
    transition: "all 0.25s ease",
  },
};
