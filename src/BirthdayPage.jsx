import birthdayGif from "./images/g1.gif";

function BirthdayPage({ onNext, onBack }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Quicksand:wght@400;500;600&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }

        .bday-page {
          min-height: 100vh;
          background: radial-gradient(ellipse at 30% 50%, #7a1530 0%, #4A0E1E 60%),
            radial-gradient(ellipse at 80% 30%, #6B1A2E 0%, transparent 70%);
          background-color: #4A0E1E;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Quicksand', sans-serif;
          position: relative;
          overflow: hidden;
          padding: 2rem;
        }

        .floatie {
          position: fixed;
          bottom: -50px;
          animation: floatUp linear infinite;
          pointer-events: none;
          z-index: 0;
        }

        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0.9; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }

        .bday-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.8rem;
          width: 65%;
        min-width: 400px;
          text-align: center;
        }

        .gif-wrap {
          animation: popIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }

        @keyframes popIn {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        .bday-gif {
          width: 180px;
          height: 180px;
          object-fit: contain;
          filter: drop-shadow(0 0 20px rgba(244, 167, 185, 0.4));
        }

        .bday-title {
          font-family: 'Dancing Script', cursive;
          font-size: 3.0rem;
          color: #FFD700;
          line-height: 1.2;
          text-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
          animation: fadeSlideUp 0.8s ease 0.4s both;
        }

        .bday-message {
          color: rgba(255, 245, 247, 0.85);
          font-size: 1.6rem;
          line-height: 1.5;
          animation: fadeSlideUp 0.8s ease 0.7s both;
          max-width: 480px;
        }

        .bday-message p {
          margin-bottom: 0.6rem;
        }

        .bday-message p:last-child {
          margin-bottom: 0;
          font-family: 'Dancing Script', cursive;
          font-size: 2.0rem;
          color: #F4A7B9;
        }

        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .next-btn {
          padding: 0.85rem 3rem;
          border-radius: 50px;
          border: 2px solid #F4A7B9;
          background: rgba(244, 167, 185, 0.1);
          color: #FFF5F7;
          font-size: 1.5rem;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          animation: fadeSlideUp 0.8s ease 1s both;
          letter-spacing: 0.05rem;
        }

        .next-btn:hover {
          background: rgba(244, 167, 185, 0.25);
          transform: scale(1.06);
          box-shadow: 0 0 24px rgba(244, 167, 185, 0.35);
        }

        .next-btn:active { transform: scale(0.95); }
      `}</style>

      <div className="bday-page">

        {["🎂","🎀","✨","💕","🎁","💫","🌸","❤️","🎊","🎉","⭐","🌹","🍰","🥂","💝"].map((e, i) => (
          <span key={i} className="floatie" style={{
            left: `${(i * 7) % 100}%`,
            fontSize: `${0.9 + (i % 3) * 0.35}rem`,
            animationDuration: `${5 + (i % 5)}s`,
            animationDelay: `${(i * 0.4) % 4}s`,
          }}>{e}</span>
        ))}

        <div className="bday-content">

          <div className="gif-wrap">
            <img src={birthdayGif} alt="birthday" />
          </div>

          <h1 className="bday-title">Happy Birthday,<br />Shubham! 🎂</h1>

          <div className="bday-message">
            <p>Wishing you a day filled with laughter, love, and all the little joys that make life beautiful.</p>
            <p>May your heart be light, your dreams shine bright, and your year ahead be as sweet as you are.</p>
            <p>Happy Birthday — celebrate big, because you deserve nothing less!</p>
            <p>Cheers to another wonderful chapter in your story. 💕</p>
          </div>

          <button className="next-btn" onClick={onNext}>Next →</button>
        <button className="next-btn" onClick={onBack}>← Back</button>
        </div>
      </div>
    </>
  )
}

export default BirthdayPage