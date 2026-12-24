import { useState } from "react";

// [file, x, y, w, h (card 405x530), cropLeft%, cropTop%, cropW%, cropH%, blur]
const cards = [
  { bg: "linear-gradient(#b199b6 45%,#d8c3dd 70%,#b199b6)", title: "Lavender", l: [["3ee441239e88014b",157,97,239,333,-50.26,0,160.78,110.21]] },
  { bg: "#e9a15a", l: [["5aa0cad605b8961d",-205,0,670,530,-1.72,0,100,100],["16f4610c8104b8bc",61,59,344,415,-78.87,-41.66,199.65,161.74]] },
  { bg: "linear-gradient(135deg,#107c76,#7ee0d5 60%,#56afac)", l: [["d6d976429660eef5",30,116,375,297,0,0,127.2,100,4]] },
  { bg: "#1f3d31", l: [["9823f75fe78cc727",-272,0,771,530]] },
  { bg: "#14062e", l: [["b814fe36f3d9fb97",0,0,405,530],["8921cee03ee21703",40,86,322,333]] },
  { bg: "#c9b9a6", l: [["1ebf36aef9545c6e",-360,0,772,530]] },
  { bg: "#8a1f14", l: [["eb0d1ff8de733e95",-185,0,771,530]] },
  { bg: "#8fb38a", l: [["2e83847dcd242061",-235,0,772,530,13.27,0,90.93,100]] },
  { bg: "#010390", l: [["ad71e8c38409c39d",70,62,265,468,-119.84,-1.36,336.81,104.01]] },
  { bg: "#333", l: [["3fbd5ecaec9982c9",-235,0,772,530,28.35,0,56.23,100]] },
  { bg: "#003ec6", l: [["e326637c36336361",11,130,367,400,-13.07,0,123.96,100.75]] },
  { bg: "#7a2a22", l: [["5b6eafae8c32b4aa",-215,0,811,558,0,0,119.18,100]] },
];
const dummy = (s, w, h) => `https://picsum.photos/seed/${s}/${w}/${h}`;
const local = (f) => `/images/${f}.png`;
const pct = (v, t) => `${(v / t) * 100}%`;

function Card({ c, i }) {
  const [fail, setFail] = useState(false);
  return (
    <div className="card" style={{ background: c.bg }}>
      <div className="zoom">
        {fail ? (
          <img className="fill" src={dummy("aure" + i, 405, 530)} alt="" onError={(e) => (e.target.style.display = "none")} />
        ) : (
          c.l.map(([f, x, y, w, h, cl = 0, ct = 0, cw = 100, ch = 100, blur]) => (
            <div key={f} className="layer" style={{ left: pct(x, 405), top: pct(y, 530), width: pct(w, 405), height: pct(h, 530), filter: blur ? `blur(${blur}px)` : undefined }}>
              <img src={local(f)} alt="" onError={() => setFail(true)} style={{ left: cl + "%", top: ct + "%", width: cw + "%", height: ch + "%" }} />
            </div>
          ))
        )}
      </div>
      {c.title && <span>{c.title}</span>}
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;800&family=Exo+2:wght@800&family=Poppins:wght@300;400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
.page{font-family:Poppins,sans-serif;background:#fff;overflow-x:hidden;color:#000}
h1,h2,h3,.brand,.marquee{font-family:'Bricolage Grotesque',sans-serif;letter-spacing:-.03em}
.hero{position:relative;aspect-ratio:1440/813;min-height:420px;background:#2a1830;color:#fff;container-type:inline-size}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.shade{position:absolute;inset:0;background:#0000008a}
.hero h1{position:absolute;left:2%;top:32%;font-size:max(36px,6.4cqw);line-height:.8;rotate:-3deg;font-weight:800}
.grad{background:linear-gradient(163deg,#e99449 3%,#ed4f89 51%,#605ba6);-webkit-background-clip:text;background-clip:text;color:transparent;display:inline-block;padding-bottom:.15em}
.pill{position:absolute;left:2%;top:60%;rotate:3deg;border:1px solid #fff;border-radius:99px;padding:14px 33px;background:none;color:#fff;font:16px Poppins,sans-serif}
.hero p{position:absolute;right:2.5%;top:61%;width:min(400px,45%);font-weight:300;font-size:14px;rotate:2.5deg}
.wrap{max-width:1251px;margin:0 auto;padding:110px 0 100px;width:calc(100% - 40px)}
.intro{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-bottom:100px}
.intro small{display:block;font:400 32px 'Bricolage Grotesque',sans-serif;margin-bottom:30px}
.intro h2{font-size:clamp(36px,4.5vw,64px);font-weight:800;line-height:1.15}
.intro h3{font-size:clamp(20px,2.3vw,32px);color:#a2a2a2;font-weight:800;line-height:1.25}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.card{position:relative;aspect-ratio:405/530;border-radius:32px;overflow:hidden;isolation:isolate;container-type:inline-size}
.zoom{position:absolute;inset:0;transition:transform .8s ease}
.card:hover .zoom{transform:scale(1.12)}
.layer{position:absolute;overflow:hidden}
.layer img{position:absolute;max-width:none;object-fit:cover}
.fill{width:100%;height:100%;object-fit:cover}
.card span{position:absolute;left:8%;bottom:5%;color:#fff;font:800 max(20px,10cqw) 'Bricolage Grotesque',sans-serif}
.cta{position:relative;overflow:hidden;min-height:795px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;padding:80px 20px}
.flow{position:absolute;top:0;bottom:0;left:0;width:400%;display:flex;animation:move 14s linear infinite}
.flow i{flex:1;background:linear-gradient(90deg,#dc8442,#c1467e 28%,#7b549a 52%,#52599c 75%,#dc8442)}
.box{position:relative;max-width:720px}
.over{font-size:12px;letter-spacing:3px;font-weight:600;text-transform:uppercase}
.box h2{font:800 clamp(44px,6vw,76px)/.95 'Exo 2',sans-serif;margin:24px 0}
.box p.body{font-size:15px;line-height:24px;opacity:.8}
.row{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:36px 0 32px}
.row input,.row button{height:48px;border:0;border-radius:24px;padding:0 24px;background:#fff;font:500 14px Poppins,sans-serif}
.row input{width:280px;color:#52599c}
.row button{font-weight:700;color:#101235;cursor:pointer}
.note{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;opacity:.5;font-weight:600}
.marquee{overflow:hidden;white-space:nowrap;margin-top:60px;font-size:140px;font-weight:800;color:#5f5f5f;opacity:.08}
.track{display:flex;width:max-content;animation:move 22s linear infinite}
.track b{padding-right:60px}
@keyframes move{from{transform:translateX(-50%)}to{transform:translateX(0)}}
footer{display:flex;flex-wrap:wrap;gap:40px;justify-content:space-between;max-width:1200px;margin:0 auto;padding:40px 20px 80px;font-size:13px;color:#444444b3}
footer div{display:flex;flex-direction:column;gap:12px;max-width:320px}
.brand{font-size:24px;font-weight:800;color:#111}
footer h4{font-size:11px;text-transform:uppercase;color:#5d5d5d99;font-weight:600}
footer button{align-self:flex-start;height:44px;padding:0 28px;border:0;border-radius:24px;color:#fff;background:linear-gradient(90deg,#e99449,#ed4f89);box-shadow:0 8px 12px #ed4f8933}
@media(max-width:800px){.intro{grid-template-columns:1fr}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero p{display:none}.card{border-radius:20px}}
`;

export default function App() {
  return (
    <div className="page">
      <style>{css}</style>
      <section className="hero">
        <img src={local("abc31a53dfa3f891")} alt="" onError={(e) => { e.target.onerror = () => (e.target.style.display = "none"); e.target.src = dummy("aurehero", 1440, 813); }} />
        <div className="shade" />
        <h1>We make<br /><span className="grad">movements.</span></h1>
        <button className="pill">Start your movement</button>
        <p>The creative engine for brands that refuse to be background noise. Strategy, story, and craft engineered for impact.</p>
      </section>
      <main className="wrap">
        <div className="intro">
          <div><small>Our Portfolio</small><h2>Ideas that become<br /><span className="grad">Identities</span></h2></div>
          <h3>From strategy and brand building to visual identities, packaging, digital experiences, and campaigns, Aure creates work designed to give brands a distinct voice and a memorable presence. Explore a selection of projects we’ve shaped from concept to execution.</h3>
        </div>
        <div className="grid">{cards.map((c, i) => <Card key={i} c={c} i={i} />)}</div>
      </main>
      <section className="cta">
        <div className="flow"><i /><i /><i /><i /></div>
        <div className="box">
          <div className="over">The Invitation</div>
          <h2>Ready to make some noise?</h2>
          <p className="body">Whether you're a scrappy start-up or a global brand<br />let's turn 'meh' into 'whoa.'</p>
          <div className="row"><input placeholder="Your email" aria-label="Your email" /><button>Start your movement ↗</button></div>
          <div className="note">No spam. Just positive aura points in your inbox.</div>
        </div>
      </section>
      <div className="marquee">
        <div className="track">{[0, 1, 2, 3].map((n) => <b key={n}>TURNING 'MEH' INTO 'WHOA'</b>)}</div>
      </div>
      <footer>
        <div><span className="brand">AURÉ</span>The creative engine for brands that refuse to be background noise.</div>
        <div><h4>Studio</h4><span>Work</span><span>Capabilities</span><span>Manifesto</span><span>Careers</span></div>
        <div><h4>Connect</h4><span>build@aureltd.com</span><span>+92 311 1177092</span><span>Instagram</span><span>LinkedIn</span></div>
        <div><h4>Newsletter</h4><span>Positive aura points, monthly.</span><button>Subscribe</button></div>
      </footer>
    </div>
  );
}
