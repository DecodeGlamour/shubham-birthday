import { useState, useEffect, useRef } from "react";

// ── STAR WISHES ──────────────────────────────────────────────────────────────
const starWishes = [
  "You make every room warmer just by walking in 🌟",
  "Your laugh is genuinely contagious ✨",
  "You're stronger than you give yourself credit for 💫",
  "The world is genuinely better with you in it 🌙",
  "Your kindness never goes unnoticed 🌟",
  "You inspire people without even trying ✨",
  "Every version of you has been worth knowing 💫",
  "You deserve all the good things coming your way 🌟",
  "Your heart is one of a kind ✨",
  "Watching you grow has been the best thing ever 💫",
  "You handle hard things with so much grace 🌟",
  "The way you care about people is rare ✨",
  "You're someone people feel safe around 💫",
  "You'll look back at this year and smile 🌟",
  "Being around you always feels like home ✨",
  "Your potential is genuinely limitless 💫",
  "You make ordinary days feel special 🌟",
  "There's no one else quite like you ✨",
  "Everything you're working toward — you'll get there 💫",
  "Happy birthday to my favourite person 🌟",
];

// ── GIFTS CONFIG ─────────────────────────────────────────────────────────────
const gifts = [
  {
    id: 1,
    emoji: "🎁",
    label: "Gift 1",
    ribbon: "#FFD700",
    box: "#4A0E1E",
    lid: "#6B1428",
    type: "letter",
    content: {
      title: "Dear Baby,",
      body: `Happiest Birthday to my Best Friend,
You've celebrated way too many birthdays without me but let's a full stop to those birthdays as my baby was born on this day and I couldn't have asked for more from god
he gave me you and you're the best part of my Book
Life without you is Phone without Internet , No Nothing just  existing and surviving 
You're the best Person and the best Boyfriend,
I loved you yesterday , I love you today and I'll love you tomorrow
so cheers to the first birthday as us
many more to come, but I wish ample full of happiness and healthiness to you
love you `,
      sign: "— Always yours 💕",
    },
  },
  {
    id: 2,
    emoji: "🎁",
    label: "Gift 2",
    ribbon: "#F4A7B9",
    box: "#7B1A2E",
    lid: "#9B2040",
    type: "bouquet",
    content: {
      note: " Here are some flower's for my baby, I wish I could give you in real these are roses and they're 520 of them , bcuz 520 in Chinese is some what pronounced as I Love You , And I love you for the rest of my life. I wish you like this bouquet and I hope and I wish I could give you this in real. Not right now but someday for sure🌸 ]",
    },
  },
  {
    id: 3,
    emoji: "🎁",
    label: "Gift 3",
    ribbon: "#FFD700",
    box: "#2C0A14",
    lid: "#4A0E1E",
    type: "sky",
  },
];

// ── SPARKLES ─────────────────────────────────────────────────────────────────
function Sparkles() {
  const items = useRef(
    Array.from({ length: 16 }, (_, i) => ({
      id: i,
      x: `${Math.random() * 220 - 110}px`,
      y: `${Math.random() * 220 - 110}px`,
      delay: `${Math.random() * 0.5}s`,
      size: `${7 + Math.random() * 10}px`,
    }))
  ).current;
  return (
    <div className="sparkles-wrap" aria-hidden>
      {items.map((s) => (
        <div key={s.id} className="sparkle" style={{ "--x": s.x, "--y": s.y, "--delay": s.delay, "--size": s.size, left: "50%", top: "50%" }} />
      ))}
    </div>
  );
}

// ── GIFT BOX ──────────────────────────────────────────────────────────────────
function GiftBox({ gift, index, onOpen, isOpen }) {
  return (
    <div className="gift-wrapper" style={{ "--i": index }}>
      <button className="gift-btn" onClick={() => !isOpen && onOpen(gift.id)} disabled={isOpen}>
        <div className="box-body" style={{ background: gift.box }}>
          <div className={`box-lid ${isOpen ? "lid-open" : ""}`} style={{ background: gift.lid }}>
            <div className="ribbon-h" style={{ background: gift.ribbon }} />
          </div>
          <div className="ribbon-v" style={{ background: gift.ribbon }} />
          <div className="bow" style={{ "--rb": gift.ribbon }}>
            <div className="bow-left" />
            <div className="bow-right" />
            <div className="bow-center" />
          </div>
          <div className="box-inner-glow" />
        </div>
        <p className="gift-label">{gift.label}</p>
        {!isOpen
          ? <p className="gift-hint">tap to open ✨</p>
          : <p className="gift-hint opened">opened! 💝</p>
        }
      </button>
      {isOpen && <Sparkles />}
    </div>
  );
}

// ── LETTER MODAL ─────────────────────────────────────────────────────────────
function LetterContent({ content }) {
  return (
    <div className="letter-wrap">
      <div className="letter-paper">
        <div className="letter-deco">💌</div>
        <h3 className="letter-title">{content.title}</h3>
        <p className="letter-body">{content.body}</p>
        <p className="letter-sign">{content.sign}</p>
      </div>
    </div>
  );
}

// ── BOUQUET MODAL ─────────────────────────────────────────────────────────────
const FLOWERS = ["🌹"];
function BouquetContent({ content }) {
  const flowers = useRef(
    Array.from({ length: 520 }, (_, i) => ({
      id: i,
      f: FLOWERS[i % FLOWERS.length],
      size: 0.7 + Math.random() * 0.7,
      delay: Math.random() * 1.2,
      rotate: Math.random() * 40 - 20,
    }))
  ).current;

  return (
    <div className="bouquet-wrap">
      <h3 className="bouquet-title">520 Flowers for You 💐</h3>
      <p className="bouquet-sub">one for every reason you're special</p>
      <div className="bouquet-field">
        {flowers.map((f) => (
          <span
            key={f.id}
            className="flower-item"
            style={{
              fontSize: `${f.size}rem`,
              "--fd": `${f.delay}s`,
              "--fr": `${f.rotate}deg`,
            }}
          >
            {f.f}
          </span>
        ))}
      </div>
      <div className="bouquet-note">
        <div className="note-ribbon" />
        <p className="note-text">{content.note}</p>
      </div>
    </div>
  );
}

// ── SKY MODAL ─────────────────────────────────────────────────────────────────
function SkyContent() {
  const [activeWish, setActiveWish] = useState(null);
  const [popPos, setPopPos] = useState({ x: 0, y: 0 });

  const stars = useRef(
    starWishes.map((wish, i) => ({
      id: i,
      wish,
      x: 4 + Math.random() * 88,
      y: 4 + Math.random() * 78,
      size: 14 + Math.random() * 18,
      delay: Math.random() * 3,
      dur: 1.5 + Math.random() * 2.5,
      bright: Math.random() > 0.5,
    }))
  ).current;

  const clouds = useRef(
    Array.from({ length: 6 }, (_, i) => ({
      id: i,
      y: 8 + i * 14,
      width: 120 + Math.random() * 180,
      opacity: 0.12 + Math.random() * 0.18,
      delay: Math.random() * 8,
      dur: 18 + Math.random() * 20,
      flip: i % 2 === 0,
    }))
  ).current;

  const handleStar = (star, e) => {
    const rect = e.currentTarget.closest(".sky-modal-inner").getBoundingClientRect();
    const btn = e.currentTarget.getBoundingClientRect();
    setPopPos({
      x: btn.left - rect.left + btn.width / 2,
      y: btn.top - rect.top,
    });
    setActiveWish(activeWish?.id === star.id ? null : star);
  };

  return (
    <div className="sky-modal-inner">
      {/* Sky background */}
      <div className="sky-bg" />

      {/* Clouds */}
      {clouds.map((c) => (
        <div
          key={c.id}
          className="cloud"
          style={{
            top: `${c.y}%`,
            width: c.width,
            opacity: c.opacity,
            "--cd": `${c.delay}s`,
            "--cdur": `${c.dur}s`,
            transform: c.flip ? "scaleX(-1)" : "none",
          }}
        />
      ))}

      {/* Stars */}
      {stars.map((s) => (
        <button
          key={s.id}
          className={`sky-star ${s.bright ? "bright" : ""} ${activeWish?.id === s.id ? "active-star" : ""}`}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: s.size,
            "--sd": `${s.delay}s`,
            "--sdur": `${s.dur}s`,
          }}
          onClick={(e) => handleStar(s, e)}
          title="click me!"
        >
          ★
        </button>
      ))}

      {/* Wish popup */}
      {activeWish && (
        <div
          className="wish-pop"
          style={{
            left: Math.min(Math.max(popPos.x, 100), (typeof window !== "undefined" ? window.innerWidth * 0.6 : 300)),
            top: popPos.y - 10,
            transform: "translate(-50%, -100%)",
          }}
        >
          <p>{activeWish.wish}</p>
          <div className="wish-arrow" />
        </div>
      )}

      {/* Footer hint */}
      <p className="sky-hint">✦ tap each star for a wish ✦</p>
    </div>
  );
}

// ── MODAL SHELL ───────────────────────────────────────────────────────────────
function Modal({ gift, onClose }) {
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-box ${gift.type === "sky" ? "modal-sky" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose}>✕</button>
        {gift.type === "letter"  && <LetterContent  content={gift.content} />}
        {gift.type === "bouquet" && <BouquetContent content={gift.content} />}
        {gift.type === "sky"     && <SkyContent />}
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function GiftsPage({ onNext, onBack }) {
  const [openedIds, setOpenedIds] = useState([]);
  const [activeGift, setActiveGift] = useState(null);

  const floats = useRef(
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: ["🎁","🎀","✨","💛","🌸","⭐","💌","🎊"][i % 8],
      x: Math.random() * 100,
      delay: Math.random() * 7,
      dur: 7 + Math.random() * 7,
    }))
  ).current;

  const handleOpen = (id) => {
    setOpenedIds((p) => [...p, id]);
    setTimeout(() => setActiveGift(gifts.find((g) => g.id === id)), 700);
  };

  return (
    <div className="gifts-page">
      {floats.map((f) => (
        <div key={f.id} className="float-emoji" style={{ left: `${f.x}%`, "--fd": `${f.delay}s`, "--fdur": `${f.dur}s` }}>
          {f.emoji}
        </div>
      ))}

      <div className="gifts-content">
        <div className="gifts-header">
          <p className="gifts-sub">There's something here for you 🎀</p>
          <h1 className="gifts-title">
            Your<br />
            <span className="gifts-accent">Gifts</span>
          </h1>
        </div>

        <div className="gifts-row">
          {gifts.map((g, i) => (
            <GiftBox key={g.id} gift={g} index={i} onOpen={handleOpen} isOpen={openedIds.includes(g.id)} />
          ))}
        </div>

        {openedIds.length === gifts.length && (
          <p className="all-opened">You opened them all! 🥹✨</p>
        )}

        <div className="nav-btns">
          <button className="nav-btn back" onClick={onBack}>← Back</button>
          <button className="nav-btn next" onClick={onNext}>Next →</button>
        </div>
      </div>

      {activeGift && <Modal gift={activeGift} onClose={() => setActiveGift(null)} />}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── PAGE ── */
        .gifts-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #FFF5F7 0%, #FFE4EC 45%, #FFF0F5 100%);
          font-family: 'Lato', sans-serif;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .float-emoji {
          position: absolute;
          bottom: -50px;
          font-size: 26px;
          opacity: 0.17;
          pointer-events: none;
          user-select: none;
          animation: floatUp var(--fdur, 8s) var(--fd, 0s) infinite linear;
        }
        @keyframes floatUp {
          0%   { transform: translateY(0) rotate(0); opacity: .17; }
          100% { transform: translateY(-115vh) rotate(360deg); opacity: 0; }
        }

        /* ── LAYOUT ── */
        .gifts-content { position: relative; z-index: 1; width: 100%; max-width: 960px; padding: 44px 24px; text-align: center; }
        .gifts-header { margin-bottom: 54px; }
        .gifts-sub { font-size: 1.05rem; font-weight: 300; color: #9B5060; letter-spacing: 2.5px; text-transform: uppercase; margin-bottom: 10px; }
        .gifts-title { font-family: 'Playfair Display', serif; font-size: clamp(3.5rem, 11vw, 6rem); line-height: 1; color: #4A0E1E; }
        .gifts-accent {
          font-style: italic; color: #FFD700;
          -webkit-text-stroke: 2px #C9A000;
          text-shadow: 0 4px 24px rgba(255,215,0,.45);
        }

        /* ── GIFT ROW ── */
        .gifts-row { display: flex; justify-content: center; align-items: flex-end; gap: 40px; flex-wrap: wrap; margin-bottom: 40px; }

        /* ── GIFT WRAPPER ── */
        .gift-wrapper {
          position: relative;
          animation: giftIn 0.65s calc(var(--i) * 0.16s + 0.2s) both cubic-bezier(.34,1.56,.64,1);
        }
        @keyframes giftIn {
          from { opacity: 0; transform: translateY(70px) scale(0.75); }
          to   { opacity: 1; transform: none; }
        }
        .gift-btn { background: none; border: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 0; }
        .gift-btn:disabled { cursor: default; }

        /* ── BOX BODY (165 × 135) ── */
        .box-body {
          width: 165px;
          height: 135px;
          border-radius: 8px;
          position: relative;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 14px 44px rgba(74,14,30,.28), 0 5px 14px rgba(74,14,30,.18);
          transition: transform .22s, box-shadow .22s;
          overflow: visible;
        }
        .gift-btn:not(:disabled):hover .box-body {
          transform: translateY(-8px) rotate(-2deg);
          box-shadow: 0 24px 56px rgba(74,14,30,.32);
        }
        .box-inner-glow {
          position: absolute; inset: 0; border-radius: 8px;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.12), transparent 60%);
          pointer-events: none;
        }

        /* Lid (173 × 34) */
        .box-lid {
          position: absolute;
          top: -22px; left: -4px;
          width: 173px; height: 34px;
          border-radius: 6px; z-index: 2;
          box-shadow: 0 -5px 12px rgba(0,0,0,.18);
          transition: transform .65s cubic-bezier(.34,1.56,.64,1), opacity .5s;
          transform-origin: top center;
        }
        .box-lid.lid-open { transform: translateY(-60px) rotateX(40deg) scale(1.06); opacity: 0; }
        .ribbon-h { position: absolute; width: 100%; height: 10px; top: 50%; transform: translateY(-50%); border-radius: 3px; }
        .ribbon-v { position: absolute; width: 12px; height: 100%; left: 50%; transform: translateX(-50%); border-radius: 3px; z-index: 1; }

        /* Bow */
        .bow { position: absolute; top: -42px; left: 50%; transform: translateX(-50%); z-index: 3; width: 64px; height: 32px; }
        .bow-left, .bow-right { position: absolute; width: 26px; height: 20px; background: var(--rb); border-radius: 50% 50% 0 0; top: 0; box-shadow: inset 0 -4px 8px rgba(0,0,0,.2); }
        .bow-left  { left: 2px;  transform: rotate(-30deg); transform-origin: bottom right; }
        .bow-right { right: 2px; transform: rotate(30deg);  transform-origin: bottom left; }
        .bow-center { position: absolute; width: 14px; height: 14px; background: var(--rb); border-radius: 50%; top: 10px; left: 50%; transform: translateX(-50%); box-shadow: 0 2px 8px rgba(0,0,0,.25); }

        .gift-label { font-family: 'Playfair Display', serif; font-size: 1.35rem; color: #4A0E1E; font-weight: 700; }
        .gift-hint { font-size: 0.9rem; color: #C07080; letter-spacing: 1px; animation: pulse 1.8s infinite; }
        .gift-hint.opened { color: #9B2040; animation: none; }
        @keyframes pulse { 0%,100%{opacity:.55} 50%{opacity:1} }

        /* Sparkles */
        .sparkles-wrap { position: absolute; inset: 0; pointer-events: none; z-index: 10; }
        .sparkle { position: absolute; width: var(--size); height: var(--size); background: #FFD700; border-radius: 50%; animation: sparkOut .85s var(--delay) both ease-out; }
        @keyframes sparkOut {
          0%   { transform: translate(-50%,-50%) translate(0,0) scale(1); opacity: 1; }
          100% { transform: translate(-50%,-50%) translate(var(--x),var(--y)) scale(0); opacity: 0; }
        }

        /* All opened */
        .all-opened { font-family: 'Playfair Display', serif; font-style: italic; font-size: 1.35rem; color: #9B2040; margin-bottom: 6px; animation: fadeUp .8s ease; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }

        /* Nav */
        .nav-btns { display: flex; justify-content: center; gap: 22px; margin-top: 36px; }
        .nav-btn { padding: 14px 38px; border-radius: 50px; border: none; font-family: 'Lato', sans-serif; font-size: 1.1rem; font-weight: 700; cursor: pointer; transition: transform .2s, box-shadow .2s; letter-spacing: 1px; }
        .nav-btn.back { background: #FFF0F5; color: #4A0E1E; border: 2px solid #F4A7B9; }
        .nav-btn.next { background: linear-gradient(135deg, #4A0E1E, #7B1A2E); color: #FFD700; box-shadow: 0 7px 26px rgba(74,14,30,.35); }
        .nav-btn:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(74,14,30,.25); }

        /* ── MODAL ── */
        .modal-overlay { position: fixed; inset: 0; background: rgba(74,14,30,.65); backdrop-filter: blur(7px); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeUp .3s ease; }
        .modal-box { background: #FFF5F7; border-radius: 22px; max-width: 560px; width: 100%; max-height: 88vh; overflow-y: auto; position: relative; box-shadow: 0 34px 90px rgba(74,14,30,.45); animation: popIn .4s cubic-bezier(.34,1.56,.64,1); }
        .modal-sky { max-width: 680px; background: transparent; overflow: hidden; }
        @keyframes popIn { from{transform:scale(.7) translateY(40px);opacity:0} to{transform:none;opacity:1} }
        .modal-close { position: sticky; top: 14px; float: right; margin: 14px 14px 0 0; background: #4A0E1E; color: #FFD700; border: none; border-radius: 50%; width: 38px; height: 38px; cursor: pointer; font-size: 1.1rem; display: flex; align-items: center; justify-content: center; z-index: 5; transition: transform .2s; }
        .modal-close:hover { transform: rotate(90deg) scale(1.1); }

        /* ── LETTER ── */
        .letter-wrap { padding: 40px 36px 44px; clear: both; }
        .letter-paper { background: linear-gradient(160deg,#fff,#FFF0F5); border: 1.5px solid #F4A7B9; border-radius: 14px; padding: 32px; }
        .letter-deco { font-size: 2.4rem; text-align: center; margin-bottom: 10px; }
        .letter-title { font-family: 'Playfair Display', serif; font-size: 1.7rem; color: #4A0E1E; margin-bottom: 18px; }
        .letter-body { font-size: 1.08rem; color: #5C2030; line-height: 1.9; white-space: pre-line; }
        .letter-sign { margin-top: 22px; font-family: 'Playfair Display', serif; font-style: italic; color: #9B2040; font-size: 1.1rem; }

        /* ── BOUQUET ── */
        .bouquet-wrap { padding: 36px 28px 44px; clear: both; }
        .bouquet-title { font-family: 'Playfair Display', serif; font-size: 1.8rem; color: #4A0E1E; text-align: center; margin-bottom: 6px; }
        .bouquet-sub { font-size: 1rem; color: #9B5060; text-align: center; margin-bottom: 22px; font-style: italic; }
        .bouquet-field {
          display: flex; flex-wrap: wrap; justify-content: center; align-items: center;
          gap: 2px; max-height: 320px; overflow-y: auto;
          background: linear-gradient(160deg, #FFF0F5, #FFE4EC);
          border-radius: 16px; padding: 16px;
          border: 1.5px solid #F4A7B9;
        }
        .flower-item {
          display: inline-block;
          transform: rotate(var(--fr, 0deg));
          animation: flowerIn .4s var(--fd, 0s) both;
          line-height: 1;
        }
        @keyframes flowerIn { from{opacity:0;transform:scale(0) rotate(var(--fr,0))} to{opacity:1;transform:scale(1) rotate(var(--fr,0))} }
        .bouquet-note {
          margin-top: 20px;
          background: #fff;
          border: 1.5px dashed #F4A7B9;
          border-radius: 12px;
          padding: 20px 24px;
          position: relative;
          box-shadow: 2px 2px 12px rgba(244,167,185,.2);
        }
        .note-ribbon {
          width: 40px; height: 6px; background: #F4A7B9; border-radius: 3px;
          margin: 0 auto 12px;
        }
        .note-text { font-size: 1.05rem; color: #5C2030; text-align: center; line-height: 1.7; font-style: italic; }

        /* ── SKY ── */
        .sky-modal-inner { position: relative; width: 100%; min-height: 660px; border-radius: 22px; overflow: hidden; }
        .sky-bg {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, #0a1e5e 0%, #1a3a8f 25%, #2e6db4 55%, #5ba3d9 75%, #a8d8f0 92%, #d4edf9 100%);
        }

        /* Clouds */
        .cloud {
          position: absolute;
          height: 60px;
          border-radius: 50px;
          background: white;
          filter: blur(10px);
          pointer-events: none;
          animation: cloudDrift var(--cdur,20s) var(--cd,0s) infinite alternate ease-in-out;
        }
        .cloud::before, .cloud::after {
          content: '';
          position: absolute;
          background: white;
          border-radius: 50%;
        }
        .cloud::before { width: 60%; height: 110%; top: -30%; left: 20%; filter: blur(6px); }
        .cloud::after  { width: 40%; height: 90%;  top: -20%; left: 50%; filter: blur(6px); }
        @keyframes cloudDrift { from{transform:translateX(-30px)} to{transform:translateX(30px)} }

        /* Stars */
        .sky-star {
          position: absolute;
          background: none; border: none; cursor: pointer; padding: 0;
          color: #FFE87C;
          text-shadow: 0 0 8px #FFD700, 0 0 20px #FFD70088;
          animation: twinkle var(--sdur,2s) var(--sd,0s) infinite ease-in-out;
          transition: transform .2s, text-shadow .2s;
          z-index: 2;
          line-height: 1;
        }
        .sky-star.bright { color: #FFFACD; text-shadow: 0 0 12px #FFD700, 0 0 30px #FFD700aa, 0 0 50px #FFD70055; }
        .sky-star:hover, .sky-star.active-star { transform: scale(1.5); text-shadow: 0 0 16px #fff, 0 0 40px #FFD700; }
        @keyframes twinkle {
          0%,100% { opacity:.5; transform:scale(.85); }
          50%      { opacity:1;  transform:scale(1.1); }
        }

        /* Wish popup */
        .wish-pop {
          position: absolute;
          background: rgba(10,20,70,.88);
          border: 1px solid rgba(255,215,0,.5);
          color: #FFF5E0;
          font-family: 'Lato', sans-serif;
          font-size: 0.92rem;
          padding: 10px 16px;
          border-radius: 10px;
          max-width: 210px;
          z-index: 10;
          pointer-events: none;
          text-align: center;
          line-height: 1.5;
          box-shadow: 0 4px 20px rgba(0,0,0,.5);
          animation: popIn .25s ease;
        }
        .wish-arrow {
          position: absolute;
          bottom: -7px; left: 50%; transform: translateX(-50%);
          width: 14px; height: 14px;
          background: rgba(10,20,70,.88);
          border-right: 1px solid rgba(255,215,0,.5);
          border-bottom: 1px solid rgba(255,215,0,.5);
          transform: translateX(-50%) rotate(45deg);
        }

        .sky-hint {
          position: absolute; bottom: 14px; width: 100%; text-align: center;
          font-size: 0.88rem; color: rgba(255,255,255,.55);
          letter-spacing: 2px; font-family: 'Lato', sans-serif;
          pointer-events: none; z-index: 2;
        }

        @media (max-width: 560px) {
          .gifts-row { gap: 20px; }
          .box-body { width: 130px; height: 106px; }
          .box-lid  { width: 138px; }
          .letter-wrap, .bouquet-wrap { padding: 26px 18px 32px; }
        }
      `}</style>
    </div>
  );
}
