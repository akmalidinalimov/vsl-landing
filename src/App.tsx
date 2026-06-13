// AI Creators Studio — VSL bridge page (v2: top-5 lead-rate improvements).
// Improvements: CTA above the fold (no top bar), first-person CTA + reassurance microcopy,
// expert face near hero (proof moved down), risk-reversal + destination naming, subtle logo square pattern.
// Swap /public/aisha-hero.webp for a new screenshot. Replace [Ekspert ismi] + the avatar with the real expert photo/name.

const BOT = "https://t.me/Aibilandaromad_bot?start=a_visible";

const css = `
#vsl-root{--cream:#FAF6EF;--ink:#1B1A18;--soft:#5A5550;--terra:#E0654A;--terra-deep:#C9482C;--cta:#E8472B;--cta-2:#F0703F;--line:rgba(27,26,24,.08);--shadow:0 16px 44px -16px rgba(201,72,44,.5);--good:#1F9D63;
  font-family:'Segoe UI',system-ui,-apple-system,sans-serif;color:var(--ink);line-height:1.5;-webkit-font-smoothing:antialiased;min-height:100vh;overflow-x:hidden;position:relative;background:var(--cream)}
#vsl-root *{box-sizing:border-box;margin:0;padding:0}
#vsl-root .bgfield{position:fixed;inset:0;z-index:0;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='42' height='42'%3E%3Crect x='6' y='6' width='3' height='3' fill='%23E0654A' fill-opacity='0.12'/%3E%3Crect x='25' y='23' width='3' height='3' fill='%23E0654A' fill-opacity='0.08'/%3E%3C/svg%3E");background-size:42px 42px}
#vsl-root .wrap{max-width:480px;margin:0 auto;padding:0 20px;position:relative;z-index:1}
#vsl-root .head{display:flex;justify-content:center;padding:16px 0 4px}
#vsl-root .logo{display:flex;align-items:center;gap:9px;font-weight:800;font-size:13.5px}
#vsl-root .logo small{display:block;font-size:8.5px;letter-spacing:3px;color:var(--terra);font-weight:700}
#vsl-root .logo svg{width:32px;height:32px}
#vsl-root .hero{padding:6px 0 8px;text-align:center}
#vsl-root .chip{display:inline-flex;align-items:center;gap:9px;background:#fff;border:1px solid var(--line);border-radius:100px;padding:5px 13px 5px 5px;box-shadow:0 6px 16px -10px rgba(0,0,0,.25);margin-bottom:14px}
#vsl-root .chip .av{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#E9C2B2,#D89A82);display:grid;place-items:center;color:#fff;font-weight:800;font-size:13px;overflow:hidden}
#vsl-root .chip .av img{width:100%;height:100%;object-fit:cover}
#vsl-root .chip .t{font-size:12px;font-weight:700;text-align:left;line-height:1.2}
#vsl-root .chip .t small{display:block;color:var(--soft);font-weight:600;font-size:10.5px}
#vsl-root h1{font-size:clamp(26px,7.6vw,34px);line-height:1.12;font-weight:800;letter-spacing:-.4px}
#vsl-root h1 .hl{color:var(--terra)}
#vsl-root .sub{margin:12px auto 0;max-width:360px;font-size:15.5px;color:var(--soft)}
#vsl-root .cta-zone{margin:18px 0 4px}
#vsl-root .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;width:100%;max-width:410px;padding:19px 24px;background:linear-gradient(135deg,var(--cta-2),var(--cta));color:#fff;font-size:18px;font-weight:800;border:none;border-radius:15px;cursor:pointer;text-decoration:none;box-shadow:var(--shadow);transition:transform .15s;animation:vbreathe 2.6s ease-in-out infinite;position:relative;overflow:hidden}
#vsl-root .btn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:vshine 3.4s infinite}
@keyframes vshine{0%{left:-60%}55%,100%{left:130%}}
@keyframes vbreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.02)}}
#vsl-root .btn:hover{transform:translateY(-2px)}
#vsl-root .reassure{margin-top:11px;font-size:12.5px;color:var(--soft);font-weight:600;display:flex;flex-wrap:wrap;gap:5px 10px;justify-content:center}
#vsl-root .reassure b{color:var(--good)}
#vsl-root .glimpse{margin-top:12px;font-size:13.5px;font-weight:700}
#vsl-root .glimpse b{color:var(--terra-deep)}
#vsl-root section{padding:22px 0}
#vsl-root .h2{font-size:19px;font-weight:800;text-align:center;margin-bottom:16px}
#vsl-root .proof .imgwrap{position:relative;border-radius:16px;overflow:hidden;box-shadow:0 22px 50px -28px rgba(40,20,10,.55);border:1px solid rgba(255,255,255,.7)}
#vsl-root .proof img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}
#vsl-root .proof .live{position:absolute;top:11px;left:11px;display:inline-flex;align-items:center;gap:6px;background:rgba(0,0,0,.55);color:#fff;font-size:11px;font-weight:800;padding:6px 11px;border-radius:100px;text-transform:uppercase;letter-spacing:.4px}
#vsl-root .proof .live .d{width:7px;height:7px;border-radius:50%;background:#37e07a}
#vsl-root .proof .who{margin-top:9px;font-size:13px;color:var(--soft);font-weight:700;text-align:center}
#vsl-root .proof .who b{color:var(--ink)}
#vsl-root .learn{display:grid;gap:10px}
#vsl-root .li{display:flex;gap:13px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:13px;padding:14px 15px;box-shadow:0 8px 22px -18px rgba(0,0,0,.35)}
#vsl-root .li .ic{flex:0 0 38px;height:38px;border-radius:11px;display:grid;place-items:center;font-size:18px;background:linear-gradient(135deg,#FCEAE3,#F8D4C7);color:var(--terra-deep)}
#vsl-root .li p{font-size:15px;font-weight:600}
#vsl-root .mentor{background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px;box-shadow:0 14px 38px -26px rgba(0,0,0,.4)}
#vsl-root .mentor .mtop{display:flex;gap:14px;align-items:center;margin-bottom:12px}
#vsl-root .mentor .mf{flex:0 0 64px;height:64px;border-radius:15px;background:linear-gradient(135deg,#E9C2B2,#D89A82);display:grid;place-items:center;color:#fff;font-size:22px;font-weight:800;overflow:hidden}
#vsl-root .mentor .mf img{width:100%;height:100%;object-fit:cover}
#vsl-root .mentor .nm{font-size:16.5px;font-weight:800}
#vsl-root .mentor .nm span{display:block;font-size:12px;font-weight:600;color:var(--terra-deep);margin-top:2px}
#vsl-root .mentor .bio{font-size:14px;color:var(--soft)}
#vsl-root .badges{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
#vsl-root .badges span{font-size:11px;font-weight:700;background:var(--cream);border:1px solid var(--line);padding:5px 9px;border-radius:100px}
#vsl-root .quote{background:linear-gradient(135deg,#fff,#FDF3EE);border:1px solid var(--line);border-radius:16px;padding:20px;text-align:center;box-shadow:0 14px 36px -24px rgba(201,72,44,.5)}
#vsl-root .quote .q{font-size:15.5px;font-weight:700;font-style:italic}
#vsl-root .quote .qwho{margin-top:10px;font-size:12.5px;color:var(--soft);font-weight:700}
#vsl-root .final{text-align:center}
#vsl-root .final .urg{font-size:13.5px;font-weight:800;color:var(--cta);margin-bottom:13px}
#vsl-root .foot{text-align:center;color:var(--soft);font-size:12px;padding:26px 0;opacity:.7}
#vsl-root .sticky{position:sticky;bottom:0;z-index:30;padding:11px 20px;display:none;background:linear-gradient(to top,var(--cream) 72%,transparent)}
@media(max-width:600px){#vsl-root .sticky{display:block}#vsl-root .sticky .btn{animation:none}#vsl-root .sticky .btn::after{display:none}}
@media(prefers-reduced-motion:reduce){#vsl-root .btn{animation:none}#vsl-root .btn::after{display:none}}
`;

const Logo = () => (
  <svg viewBox="0 0 40 40" fill="none">
    <path d="M8 32 L18 8 L22 8 L13 32 Z" fill="#1B1A18" />
    <path d="M22 8 L26 8 L26 32 L22 32 Z" fill="#1B1A18" />
    <rect x="27" y="9" width="3" height="3" fill="#E0654A" />
    <rect x="31" y="11" width="2.5" height="2.5" fill="#E0654A" opacity=".8" />
    <rect x="30" y="15" width="3" height="3" fill="#E0654A" opacity=".6" />
    <path d="M18 22 l1.6 3.2 3.2 1.6 -3.2 1.6 -1.6 3.2 -1.6 -3.2 -3.2 -1.6 3.2 -1.6 Z" fill="#E0654A" />
  </svg>
);

export default function App() {
  return (
    <div id="vsl-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="bgfield" />
      <div className="wrap">
        <div className="head">
          <div className="logo"><Logo /><span>AI CREATORS<small>STUDIO</small></span></div>
        </div>

        {/* HERO — CTA in the first viewport */}
        <section className="hero">
          <div className="chip">
            <span className="av">E</span>
            <span className="t">Shvetsiyalik AI eksperti<small>7 yil tajriba · 5 000+ o'quvchi</small></span>
          </div>
          <h1>AI bilan <span className="hl">5 xil yo'lda</span> pul ishlashni o'rganing</h1>
          <p className="sub">Bepul video dars — telefoningiz bilan, 0 dan. Tajriba kerak emas.</p>
          <div className="cta-zone">
            <a className="btn" href={BOT} target="_blank" rel="noopener noreferrer">Ha, bepul darsni ochish →</a>
            <div className="reassure"><span><b>✓</b> 100% bepul</span><span><b>✓</b> Telegramda ochiladi</span><span><b>✓</b> karta kerak emas</span></div>
            <div className="glimpse">⭐⭐⭐⭐⭐ <b>4.9</b> · 5 000+ o'quvchi qo'shilgan</div>
          </div>
        </section>

        {/* PROOF — moved below the hero */}
        <section className="proof">
          <div className="h2">Aisha AI bilan 1-oyda $1 500 ishladi</div>
          <div className="imgwrap">
            <span className="live"><span className="d" /> Haqiqiy natija</span>
            <img src="/aisha-hero.webp" alt="Aisha natijasi" />
          </div>
          <div className="who"><b>Aisha</b>, 23 yosh · Toshkent · AI kontent bilan</div>
        </section>

        <section>
          <div className="h2">Bepul darsda nimani o'rganasiz</div>
          <div className="learn">
            <div className="li"><div className="ic">💸</div><p>AI bilan pul ishlashning 5 ta sinalgan yo'li</p></div>
            <div className="li"><div className="ic">📱</div><p>Faqat telefon bilan 0 dan boshlash</p></div>
            <div className="li"><div className="ic">🎯</div><p>Birinchi mijoz va birinchi daromadga yetish</p></div>
          </div>
        </section>

        <section>
          <div className="h2">Sizga kim o'rgatadi</div>
          <div className="mentor">
            <div className="mtop"><div className="mf">E</div><div><div className="nm">[Ekspert ismi]<span>Shvetsiyalik AI eksperti</span></div></div></div>
            <p className="bio">7 yildan beri sun'iy intellekt bilan ishlaydi. 5 000+ o'quvchiga AI yordamida onlayn daromad qilishni o'rgatgan.</p>
            <div className="badges"><span>🌍 Shvetsiya</span><span>👥 5 000+ o'quvchi</span><span>⭐ 4.9 reyting</span></div>
          </div>
        </section>

        <section>
          <div className="quote">
            <div className="q">«Darsdan keyin AI bilan birinchi oyda ~5 mln so'm ishladim. Bu haqiqat!»</div>
            <div className="qwho">— Diyor, 22 yosh · Toshkent</div>
          </div>
        </section>

        <section className="final">
          <div className="urg">⚡ Joylar tez tugaydi — hoziroq qo'shiling</div>
          <a className="btn" href={BOT} target="_blank" rel="noopener noreferrer">Ha, bepul darsni ochish →</a>
          <div className="reassure" style={{ justifyContent: "center", marginTop: "11px" }}><span>Bepul · karta kerak emas · istalgan vaqtda chiqasiz</span></div>
        </section>

        <div className="foot">© 2026 AI Creators Studio</div>
      </div>
      <div className="sticky"><a className="btn" href={BOT} target="_blank" rel="noopener noreferrer">Ha, bepul darsni ochish →</a></div>
    </div>
  );
}
