import { useState, useEffect } from "react"

function CandlePage({ onNext, onBack }) {
  const [candles, setCandles] = useState([true, true])
  const [fireworks, setFireworks] = useState([])
  const [showMessage, setShowMessage] = useState(false)
  const allBlown = candles.every(c => !c)

  const blowCandle = (i) => {
    const updated = [...candles]
    updated[i] = false
    setCandles(updated)
  }

  useEffect(() => {
    if (allBlown) {
      const fw = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 60}%`,
        color: ["#FFD700","#F4A7B9","#fff","#ff6b9d","#c084fc"][i % 5],
        delay: `${Math.random() * 1.5}s`,
        size: `${0.6 + Math.random() * 0.8}rem`
      }))
      setFireworks(fw)
      setTimeout(() => setShowMessage(true), 1200)
    }
  }, [allBlown])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Quicksand:wght@400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }

        .candle-page {
          min-height: 100vh;
          background: radial-gradient(ellipse at 20% 50%, #6B1A2E 0%, #4A0E1E 50%, #3a0818 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: 'Quicksand', sans-serif;
          position: relative;
          overflow: hidden;
          padding: 2rem;
          gap: 1.5rem;
        }

        .floatie {
          position: fixed;
          bottom: -50px;
          animation: floatUp linear infinite;
          pointer-events: none;
          z-index: 0;
        }

        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .page-title {
          font-family: 'Dancing Script', cursive;
          font-size: 2.8rem;
          color: #FFD700;
          text-align: center;
          text-shadow: 0 0 20px rgba(255,215,0,0.4);
          z-index: 1;
          animation: fadeSlideUp 0.7s ease both;
        }

        .subtitle {
          color: #F4A7B9;
          font-size: 0.95rem;
          z-index: 1;
          animation: fadeSlideUp 0.7s ease 0.2s both;
        }

        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* CAKE */
        .cake-wrap {
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: fadeSlideUp 0.7s ease 0.3s both;
        }

        .candles-row {
          display: flex;
          gap: 3rem;
          margin-bottom: 0.3rem;
          align-items: flex-end;
        }

        .candle-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .candle-wrap:hover { transform: scale(1.08); }

        .flame {
          width: 16px;
          height: 24px;
          background: radial-gradient(ellipse at 50% 80%, #FFD700, #ff8c00, #ff4500);
          border-radius: 50% 50% 30% 30%;
          animation: flicker 0.6s ease-in-out infinite alternate;
          box-shadow: 0 0 10px #FFD700, 0 0 20px #ff8c00;
          margin-bottom: 2px;
        }

        @keyframes flicker {
          0% { transform: scaleX(1) scaleY(1) rotate(-3deg); opacity: 1; }
          100% { transform: scaleX(0.85) scaleY(1.1) rotate(3deg); opacity: 0.85; }
        }

        .flame.blown {
          display: none;
        }

        .smoke {
          width: 4px;
          height: 20px;
          background: linear-gradient(to top, rgba(200,200,200,0.6), transparent);
          border-radius: 4px;
          animation: smokeUp 1s ease infinite;
          margin-bottom: 2px;
        }

        @keyframes smokeUp {
          0% { opacity: 0.6; transform: scaleX(1) translateY(0); }
          100% { opacity: 0; transform: scaleX(2) translateY(-15px); }
        }

        .candle-body {
          width: 18px;
          height: 55px;
          background: linear-gradient(to right, #F4A7B9, #ff6b9d, #F4A7B9);
          border-radius: 4px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }

        .candle-base {
          width: 24px;
          height: 8px;
          background: #FFD700;
          border-radius: 4px;
        }

        /* CAKE TIERS */
        .cake-top {
          width: 200px;
          height: 65px;
          background: linear-gradient(to bottom, #ffb3c6, #ff85a1);
          border-radius: 16px 16px 0 0;
          position: relative;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }

        .cake-top::before {
          content: '';
          position: absolute;
          top: -12px;
          left: 0; right: 0;
          height: 22px;
          background: #fff0f5;
          border-radius: 50%;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        .cake-bottom {
          width: 260px;
          height: 80px;
          background: linear-gradient(to bottom, #ff85a1, #e05c7a);
          border-radius: 0 0 20px 20px;
          position: relative;
          box-shadow: 0 6px 20px rgba(0,0,0,0.4);
        }

        .cake-bottom::before {
          content: '';
          position: absolute;
          top: -10px;
          left: 0; right: 0;
          height: 20px;
          background: #ffb3c6;
          border-radius: 50%;
        }

        /* drips */
        .drips {
          position: absolute;
          top: 0; left: 0; right: 0;
          display: flex;
          justify-content: space-around;
          padding: 0 10px;
        }

        .drip {
          width: 12px;
          height: 22px;
          background: #fff0f5;
          border-radius: 0 0 50% 50%;
          margin-top: -5px;
        }

        .cake-plate {
          width: 300px;
          height: 18px;
          background: linear-gradient(to bottom, #f5f5f5, #ddd);
          border-radius: 50%;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        }

        /* BLOW INSTRUCTION */
        .blow-hint {
          color: rgba(255,245,247,0.7);
          font-size: 0.85rem;
          z-index: 1;
          animation: pulse 1.5s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }

        /* FIREWORKS */
        .firework {
          position: fixed;
          pointer-events: none;
          z-index: 10;
          animation: burst 0.8s ease forwards;
          font-size: 1.5rem;
        }

        @keyframes burst {
          0% { transform: scale(0) rotate(0deg); opacity: 1; }
          60% { transform: scale(1.5) rotate(180deg); opacity: 1; }
          100% { transform: scale(2) rotate(360deg); opacity: 0; }
        }

        /* MESSAGE */
        .message-card {
          position: fixed;
          inset: 0;
          background: rgba(26, 0, 8, 0.92);
          backdrop-filter: blur(8px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 20;
          padding: 2rem;
          animation: fadeIn 0.6s ease both;
          gap: 1.5rem;
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        .message-title {
          font-family: 'Dancing Script', cursive;
          font-size: 3rem;
          color: #FFD700;
          text-align: center;
          text-shadow: 0 0 30px rgba(255,215,0,0.5);
        }

        .message-text {
          color: rgba(255,245,247,0.9);
          font-size: 1.55rem;
          line-height: 2;
          text-align: center;
          max-width: 520px;
          animation: fadeSlideUp 0.8s ease 0.3s both;
        }

        .message-text span {
          display: block;
          margin-bottom: 0.4rem;
        }

        .message-love {
          font-family: 'Dancing Script', cursive;
          font-size: 1.95rem;
          color: #F4A7B9;
          text-align: center;
          animation: fadeSlideUp 0.8s ease 0.6s both;
        }

        .nav-btns {
          display: flex;
          gap: 1rem;
          animation: fadeSlideUp 0.8s ease 0.9s both;
        }

        .btn {
          padding: 0.8rem 2.5rem;
          border-radius: 50px;
          border: 2px solid #F4A7B9;
          background: rgba(244, 167, 185, 0.1);
          color: #FFF5F7;
          font-size: 1rem;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn:hover {
          background: rgba(244,167,185,0.25);
          transform: scale(1.06);
          box-shadow: 0 0 20px rgba(244,167,185,0.3);
        }

        .btn.back {
          background: transparent;
          border: 1px solid rgba(244,167,185,0.3);
          font-size: 0.85rem;
          padding: 0.6rem 2rem;
        }
      `}</style>

      <div className="candle-page">

        {["🎂","🎀","✨","💕","🎆","💫","🌸","❤️","🎊","🎉"].map((e, i) => (
          <span key={i} className="floatie" style={{
            left: `${(i * 10) % 100}%`,
            fontSize: `${0.9 + (i % 3) * 0.3}rem`,
            animationDuration: `${5 + (i % 5)}s`,
            animationDelay: `${(i * 0.5) % 4}s`,
          }}>{e}</span>
        ))}

        <p className="page-title">Make a Wish, Shubham! 🎂</p>
        <p className="subtitle">click each candle to blow it out 🕯️</p>

        <div className="cake-wrap">

          {/* candles above cake */}
          <div className="candles-row">
            {candles.map((lit, i) => (
              <div key={i} className="candle-wrap" onClick={() => blowCandle(i)}>
                {lit
                  ? <div className="flame" />
                  : <div className="smoke" />
                }
                <div className="candle-body" />
                <div className="candle-base" />
              </div>
            ))}
          </div>

          {/* cake */}
          <div className="cake-top">
            <div className="drips">
              {[...Array(5)].map((_, i) => <div key={i} className="drip" />)}
            </div>
          </div>
          <div className="cake-bottom">
            <div className="drips">
              {[...Array(7)].map((_, i) => <div key={i} className="drip" />)}
            </div>
          </div>
          <div className="cake-plate" />

        </div>

        {!allBlown && <p className="blow-hint">tap a candle to blow it out 💨</p>}

        {/* fireworks */}
        {fireworks.map(fw => (
          <span key={fw.id} className="firework" style={{
            left: fw.left,
            top: fw.top,
            color: fw.color,
            fontSize: fw.size,
            animationDelay: fw.delay,
          }}>✦</span>
        ))}

        {/* message overlay */}
        {showMessage && (
          <div className="message-card">
            <p className="message-title">🎆 Yayyyy!! 🎆</p>
            <div className="message-text">
              <span>I'm wishing you a very Happy Birthday Baby,</span>
              <span>I wish you Love And Success on this Birthday. 💕</span>
              <span>I hope you are always full of happiness and confidence</span>
              <span>to solve any issue — Live Forever, Smile Wider,</span>
              <span>Shine Brighterrr anddd Earn Heavierrrr ✨</span>
            </div>
            <p className="message-love">I love you so very much 🥺<br/>Wishing my Baby a very Happy Birthday again 🎂</p>
            <div className="nav-btns">
              <button className="btn back" onClick={onBack}>← back</button>
              <button className="btn" onClick={onNext}>next →</button>
            </div>
          </div>
        )}

      </div>
    </>
  )
}

export default CandlePage