// AI Creators Studio — VSL bridge page (recommended design).
// One goal: click the red button -> Telegram bot. Mobile-first.
// To update the proof image: replace /public/aisha-hero.webp (keep the name).

const BOT = "https://t.me/Aibilandaromad_bot?start=a_visible";

const css = `
#vsl-root{--cream:#FAF6EF;--ink:#1B1A18;--soft:#5A5550;--terra:#E0654A;--terra-deep:#C9482C;--cta:#E8472B;--cta-2:#F0703F;--line:rgba(27,26,24,.08);--shadow:0 18px 50px -18px rgba(201,72,44,.45);
  font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:var(--cream);color:var(--ink);line-height:1.5;-webkit-font-smoothing:antialiased;min-height:100vh;overflow-x:hidden}
#vsl-root *{box-sizing:border-box;margin:0;padding:0}
#vsl-root .wrap{max-width:560px;margin:0 auto;padding:0 22px;position:relative}
#vsl-root .ticker{background:linear-gradient(90deg,var(--cta),var(--terra-deep));color:#fff;text-align:center;font-size:12.5px;font-weight:700;padding:9px 12px;letter-spacing:.2px}
#vsl-root .ticker b{font-weight:900}
#vsl-root .head{display:flex;justify-content:center;padding:22px 0 6px}
#vsl-root .logo{display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:.5px}
#vsl-root .logo svg{width:34px;height:34px}
#vsl-root .logo small{display:block;font-size:9px;letter-spacing:3px;color:var(--terra);font-weight:700}
#vsl-root .logo .t{font-size:14px;line-height:1.1}
#vsl-root .hero{padding:18px 0 8px;text-align:center;position:relative}
#vsl-root .badge{display:inline-flex;align-items:center;gap:7px;background:#fff;border:1px solid var(--line);color:var(--terra-deep);font-weight:700;font-size:12.5px;padding:8px 14px;border-radius:100px;box-shadow:0 6px 18px -10px rgba(0,0,0,.2);margin-bottom:18px}
#vsl-root .badge .dot{width:7px;height:7px;border-radius:50%;background:var(--cta);animation:vpulse 1.8s infinite}
@keyframes vpulse{0%{box-shadow:0 0 0 0 rgba(232,71,43,.55)}70%{box-shadow:0 0 0 10px rgba(232,71,43,0)}100%{box-shadow:0 0 0 0 transparent}}
#vsl-root h1{font-size:clamp(27px,7.4vw,40px);line-height:1.1;font-weight:800;letter-spacing:-.4px}
#vsl-root h1 .hl{color:var(--terra)}
#vsl-root .sub{margin:16px auto 0;max-width:430px;font-size:16px;color:var(--soft)}
#vsl-root .proof{margin:24px 0 6px;position:relative}
#vsl-root .imgwrap{position:relative;border-radius:18px;overflow:hidden;box-shadow:0 26px 60px -28px rgba(40,20,10,.6);border:1px solid rgba(255,255,255,.7)}
#vsl-root .proof img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover}
#vsl-root .live{position:absolute;top:12px;left:12px;display:inline-flex;align-items:center;gap:6px;background:rgba(0,0,0,.55);color:#fff;font-size:11px;font-weight:800;padding:6px 11px;border-radius:100px;letter-spacing:.4px;text-transform:uppercase}
#vsl-root .live .d{width:7px;height:7px;border-radius:50%;background:#37e07a;animation:vpulse2 1.6s infinite}
@keyframes vpulse2{0%{box-shadow:0 0 0 0 rgba(55,224,122,.6)}70%{box-shadow:0 0 0 8px rgba(55,224,122,0)}100%{box-shadow:0 0 0 0 transparent}}
#vsl-root .who{margin-top:10px;font-size:13px;color:var(--soft);font-weight:700;text-align:center}
#vsl-root .who b{color:var(--ink)}
#vsl-root .cta-zone{margin:22px 0 8px;text-align:center}
#vsl-root .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:420px;padding:20px 26px;background:linear-gradient(135deg,var(--cta-2),var(--cta));color:#fff;font-size:18px;font-weight:800;border:none;border-radius:16px;cursor:pointer;text-decoration:none;box-shadow:var(--shadow);transition:transform .15s,box-shadow .15s;animation:vbreathe 2.6s ease-in-out infinite;position:relative;overflow:hidden}
#vsl-root .btn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:vshine 3.4s infinite}
@keyframes vshine{0%{left:-60%}55%,100%{left:130%}}
@keyframes vbreathe{0%,100%{transform:scale(1)}50%{transform:scale(1.022)}}
#vsl-root .btn:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 24px 60px -16px rgba(201,72,44,.6)}
#vsl-root .micro{margin-top:13px;font-size:13px;color:var(--soft);font-weight:600}
#vsl-root .stars{margin-top:14px;font-size:14px;font-weight:700}
#vsl-root .stars b{color:var(--terra-deep)}
#vsl-root .inside{margin:42px 0 8px}
#vsl-root .inside h2{font-size:21px;font-weight:800;text-align:center;margin-bottom:20px}
#vsl-root .row{display:flex;gap:14px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:14px;padding:15px 16px;margin-bottom:11px;box-shadow:0 8px 24px -18px rgba(0,0,0,.4)}
#vsl-root .row .ic{flex:0 0 40px;height:40px;border-radius:11px;display:grid;place-items:center;font-size:19px;background:linear-gradient(135deg,#FCEAE3,#F8D4C7);color:var(--terra-deep)}
#vsl-root .row p{font-size:15px;font-weight:600}
#vsl-root .quote{margin:30px 0;background:linear-gradient(135deg,#fff,#FDF3EE);border:1px solid var(--line);border-radius:18px;padding:22px;text-align:center;box-shadow:0 14px 36px -24px rgba(201,72,44,.5)}
#vsl-root .quote .q{font-size:16.5px;font-weight:700;font-style:italic}
#vsl-root .quote .qwho{margin-top:12px;font-size:13px;color:var(--soft);font-weight:700}
#vsl-root .final{text-align:center;margin:8px 0}
#vsl-root .final .urg{font-size:14px;font-weight:800;color:var(--cta);margin-bottom:14px}
#vsl-root .foot{text-align:center;color:var(--soft);font-size:12px;padding:30px 0;opacity:.7}
#vsl-root .sticky{position:sticky;bottom:0;z-index:30;padding:12px 22px;display:none;background:linear-gradient(to top,var(--cream) 72%,transparent)}
@media(max-width:600px){#vsl-root .sticky{display:block}#vsl-root .sticky .btn{animation:none}#vsl-root .sticky .btn::after{display:none}}
@media(prefers-reduced-motion:reduce){#vsl-root .btn,#vsl-root .badge .dot,#vsl-root .live .d{animation:none}#vsl-root .btn::after{display:none}}
`;

export default function App() {
  return (
    <div id="vsl-root">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="ticker">⚡ <b>BUGUN</b> qo'shilganlar uchun bepul darslik · joylar cheklangan</div>

      <div className="wrap">
        <div className="head">
          <div className="logo">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M8 32 L18 8 L22 8 L13 32 Z" fill="#1B1A18" />
              <path d="M22 8 L26 8 L26 32 L22 32 Z" fill="#1B1A18" />
              <rect x="27" y="9" width="3" height="3" fill="#E0654A" />
              <rect x="31" y="11" width="2.5" height="2.5" fill="#E0654A" opacity=".8" />
              <rect x="30" y="15" width="3" height="3" fill="#E0654A" opacity=".6" />
              <path d="M18 22 l1.6 3.2 3.2 1.6 -3.2 1.6 -1.6 3.2 -1.6 -3.2 -3.2 -1.6 3.2 -1.6 Z" fill="#E0654A" />
            </svg>
            <span className="t">AI CREATORS<small>STUDIO</small></span>
          </div>
        </div>

        <section className="hero">
          <div className="badge"><span className="dot" /> Shvetsiyalik AI eksperti darsligi</div>
          <h1>AI bilan <span className="hl">5 xil yo'lda</span> birinchi $1 000'ingizni ishlang</h1>
          <p className="sub">Sun'iy intellekt yordamida pul ishlashning sinalgan yo'llarini o'rganing. To'liq darslik — Telegram botimizda, bepul.</p>

          <div className="proof">
            <div className="imgwrap">
              <span className="live"><span className="d" /> Haqiqiy natija</span>
              <img src="/aisha-hero.webp" alt="Aisha AI bilan $1500 ishladi" />
            </div>
            <div className="who"><b>Aisha</b>, 23 yosh · AI kontent bilan <b>$1 500</b> · 1-oy</div>
          </div>

          <div className="cta-zone">
            <a className="btn" href={BOT} target="_blank" rel="noopener noreferrer">🚀 Bepul darsni ochish</a>
            <div className="micro">100% bepul · Atigi 2 daqiqa · Karta talab qilinmaydi</div>
            <div className="stars">⭐⭐⭐⭐⭐ <b>4.9/5</b> · 5 000+ o'quvchi qo'shilgan</div>
          </div>
        </section>

        <section className="inside">
          <h2>Darslik ichida nimani o'rganasiz</h2>
          <div className="row"><div className="ic">💸</div><p>AI bilan pul ishlashning 5 ta sinalgan yo'li</p></div>
          <div className="row"><div className="ic">⚡</div><p>Eng kuchli AI vositalari va amaliy foydalanish</p></div>
          <div className="row"><div className="ic">🎯</div><p>Birinchi mijoz va birinchi $1 000'ingizga erishish</p></div>
        </section>

        <div className="quote">
          <div className="q">«Darsdan keyin AI bilan birinchi oyda $400 ishladim. Bu haqiqatan ishlaydi!»</div>
          <div className="qwho">— Diyor, 22 yosh · Toshkent</div>
        </div>

        <section className="final">
          <div className="urg">⚡ Joylar tez tugaydi — hoziroq qo'shiling</div>
          <a className="btn" href={BOT} target="_blank" rel="noopener noreferrer">Darsni ko'rish →</a>
        </section>

        <div className="foot">© 2026 AI Creators Studio</div>
      </div>

      <div className="sticky">
        <a className="btn" href={BOT} target="_blank" rel="noopener noreferrer">🚀 Bepul darsni ochish</a>
      </div>
    </div>
  );
}
