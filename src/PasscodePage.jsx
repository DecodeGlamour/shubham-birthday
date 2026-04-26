import { useState, useEffect } from "react"
import couplePhoto from "./images/us1.jpg"

function PasscodePage({ onCorrect }) {
  const [input, setInput] = useState([])
  const [shake, setShake] = useState(false)
  const [hearts, setHearts] = useState([])
  const PASSCODE = "1625"

  useEffect(() => {
    const emojis = ["💕","🌸","✨","💗","🌷","💫","🎀","❤️","⭐","🌹"]
    const generated = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: `${Math.random() * 100}%`,
      duration: `${5 + Math.random() * 5}s`,
      delay: `${Math.random() * 5}s`,
      size: `${0.9 + Math.random() * 0.8}rem`
    }))
    setHearts(generated)
  }, [])

  const handlePress = (num) => {
    if (input.length < 4) {
      const newInput = [...input, num]
      setInput(newInput)
      if (newInput.join("") === PASSCODE) {
        setTimeout(() => onCorrect(), 600)
      } else if (newInput.length === 4) {
        setShake(true)
        setTimeout(() => { setShake(false); setInput([]) }, 600)
      }
    }
  }

  const handleDelete = () => setInput(input.slice(0, -1))

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Quicksand:wght@400;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }

        .page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Quicksand', sans-serif;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          background: radial-gradient(ellipse at 30% 50%, #7a1530 0%, #4A0E1E 60%),
            radial-gradient(ellipse at 80% 30%, #6B1A2E 0%, transparent 70%);
          background-color: #4A0E1E;
        }

        .floatie {
          position: fixed;
          bottom: -50px;
          animation: floatUp linear infinite;
          pointer-events: none;
          z-index: 999;
        }

        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(0deg);   opacity: 0.9; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .wrapper {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          max-width: 980px;
          width: 100%;
          z-index: 1;
          position: relative;
        }

        .left-card, .right-card {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(244, 167, 185, 0.2);
          border-radius: 28px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 680px;
          padding: 2.5rem;
          max-width: 980px;
        }

        .photo-wrap {
          position: relative;
          width: 100%;
          max-width: 300px;
        }

        .photo-wrap img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          border-radius: 20px;
          border: 3px solid rgba(244, 167, 185, 0.4);
          box-shadow: 0 8px 30px rgba(0,0,0,0.5);
          display: block;
        }

        .sticker {
          position: absolute;
          font-size: 1.8rem;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
          animation: wobble 3s ease-in-out infinite;
        }

        @keyframes wobble {
          0%, 100% { transform: rotate(-6deg) scale(1); }
          50% { transform: rotate(6deg) scale(1.12); }
        }

        .s1 { top: -16px; left: -16px; animation-delay: 0s; }
        .s2 { top: -16px; right: -16px; animation-delay: 0.5s; }
        .s3 { bottom: -16px; left: -16px; animation-delay: 1s; }
        .s4 { bottom: -16px; right: -16px; animation-delay: 1.5s; }
        .s5 { top: 42%; left: -22px; animation-delay: 0.3s; font-size: 1.3rem; }
        .s6 { top: 42%; right: -22px; animation-delay: 0.8s; font-size: 1.3rem; }

        .for-text {
          text-align: center;
          margin-top: 1.5rem;
          font-family: 'Dancing Script', cursive;
          font-size: 1.8rem;
          color: #F4A7B9;
          line-height: 1.5;
        }

        .title {
          font-family: 'Dancing Script', cursive;
          font-size: 1.9rem;
          color: #FFF5F7;
          text-align: center;
          line-height: 1.4;
          margin-bottom: 0.2rem;
        }

        .hint {
          font-size: 0.8rem;
          color: #F4A7B9;
          text-align: center;
          margin-bottom: 0.5rem;
        }

        .boxes {
          display: flex;
          gap: 0.8rem;
          margin-bottom: 0.5rem;
        }

        .box {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          border: 2px solid rgba(244, 167, 185, 0.4);
          background: rgba(244, 167, 185, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          color: #FFD700;
          font-weight: bold;
          transition: all 0.2s;
        }

        .box.filled {
          border-color: #FFD700;
          box-shadow: 0 0 14px rgba(255, 215, 0, 0.4);
          background: rgba(255, 215, 0, 0.08);
        }

        .shake { animation: shake 0.5s ease; }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-8px); }
          80% { transform: translateX(8px); }
        }

        .keypad {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.65rem;
        }

        .key {
          border-radius: 50%;
          width: 72px;
          height: 72px;
          font-size: 1.5rem;
          border: 1.5px solid rgba(244, 167, 185, 0.35);
          background: rgba(244, 167, 185, 0.06);
          color: #FFF5F7;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s;
        }

        .key:hover {
          background: rgba(244, 167, 185, 0.22);
          border-color: #F4A7B9;
          transform: scale(1.1);
          box-shadow: 0 0 14px rgba(244, 167, 185, 0.3);
        }

        .key:active { transform: scale(0.92); }
        .key.delete { 
        color: #FFD700;
        border-color: rgba(255, 215, 0, 0.5);
        font-size: 1.4rem;
        }
        .empty-key { width: 62px; height: 62px; }
      `}</style>

      <div className="page">

        {hearts.map(h => (
          <span key={h.id} className="floatie" style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: h.duration,
            animationDelay: h.delay,
          }}>{h.emoji}</span>
        ))}

        <div className="wrapper">
          <div className="left-card">
            <div className="photo-wrap">
              <span className="sticker s1">🎀</span>
              <span className="sticker s2">✨</span>
              <span className="sticker s3">💕</span>
              <span className="sticker s4">🌸</span>
              <span className="sticker s5">💫</span>
              <span className="sticker s6">🌷</span>
              <img src={couplePhoto} alt="us" />
            </div>
            <p className="for-text">For my Everything,<br />Shubham 🎀</p>
          </div>

          <div className="right-card">
            <p className="title">Enter the secret<br />code, My Love 🔐</p>
            <p className="hint">Hint: The date you became Mine 💕</p>

            <div className={`boxes ${shake ? "shake" : ""}`}>
              {[0,1,2,3].map((i) => (
                <div key={i} className={`box ${input[i] ? "filled" : ""}`}>
                  {input[i] || ""}
                </div>
              ))}
            </div>

            <div className="keypad">
              {[1,2,3,4,5,6,7,8,9,"←",0,""].map((num, i) => (
                num === "" ? <div key={i} className="empty-key" /> :
                num === "←" ? (
                  <button key={i} className="key delete" onClick={handleDelete}>←</button>
                ) : (
                  <button key={i} className="key" onClick={() => handlePress(String(num))}>{num}</button>
                )
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PasscodePage