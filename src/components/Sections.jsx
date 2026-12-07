import React from 'react';
import { SecHead } from './Pillars.jsx';
import { Photo } from './Photo.jsx';
// Tiers, Stories, Trust, Geography, Trustees, Press, FinalCTA, Footer

function Tiers({ data, onGive }){
  const fmt = (n) => n >= 1000000 ? "$" + (n/1000000) + "M" : "$" + (n/1000).toFixed(0) + "K";
  return (
    <section id="campaign-tiers" className="container tiers-section">
      <SecHead
        idx="05"
        kicker="Founding circles · capital campaign"
        title="Build a <em>generational legacy</em> in the country that built you."
        blurb="The Bharat Initiative recognises four founding circles. Each carries a level of permanent recognition, governance access, and field engagement commensurate with the gift."
      />
      <div className="tier-grid">
        {data.tiers.map((t, i) => (
          <div key={i} className={"tier" + (t.featured ? " featured" : "")}>
            {t.featured && <div className="badge">Most committed</div>}
            <div className="tier-name">{t.name}</div>
            <div className="tier-amt"><span className="ccy">$</span>{fmt(t.amount).replace('$','')}</div>
            <div className="tier-impact">{t.impact}</div>
            <div className="tier-rec">{t.recognition}</div>
            <button className="tier-cta" onClick={() => onGive(t.amount <= 100000 ? t.amount : undefined, "once")}>Pledge as {t.name.toLowerCase()} <span className="arrow">→</span></button>
          </div>
        ))}
      </div>

      <div className="small-gifts" style={{marginTop:64,display:'grid',gridTemplateColumns:'1fr 1fr',gap:48}}>
        <div>
          <div className="eyebrow"><span className="dot"></span>Smaller gifts, equal honour</div>
          <p className="lead" style={{marginTop:14}}>Every Vidyalaya begins with a single donor. Three hundred and sixty-five dollars — a dollar a day — funds one school for one year. Most of our 14,000 founding donors began here.</p>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:0,borderTop:'1px solid var(--rule)'}}>
          {data.small_gifts.map((g, i) => (
            <div key={i} style={{padding:'20px 18px',borderRight: i%2===0 ? '1px solid var(--rule-soft)' : 'none', borderBottom: i<2 ? '1px solid var(--rule-soft)' : 'none'}}>
              <div className="figure" style={{fontFamily:'var(--serif)',fontSize:36,color:'var(--ink)'}}>${g.amount.toLocaleString()}</div>
              <div className="mono" style={{margin:'4px 0 8px'}}>{g.label}</div>
              <div style={{fontSize:13,color:'var(--ink-2)',lineHeight:1.5}}>{g.impact}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories({ data }){
  return (
    <section className="stories-section">
      <div className="container">
        <SecHead
          idx="06"
          kicker="Voices from the villages"
          title="Three lives. <em>Three thousand more</em> just like them."
        />
        <div className="story-grid">
          {data.stories.map((s, i) => (
            <article key={i} className="story">
              <Photo src={data.images.stories[i]} label={s.kicker} className="story-img" />
              <div className="story-kicker">{s.kicker}</div>
              <p className="story-quote">{s.quote}</p>
              <p className="story-body">{s.body}</p>
              <div className="story-name">— {s.name}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Geography({ data }){
  const max = Math.max(...data.geography.map(g => g.schools));
  return (
    <section className="geo-section">
      <div className="container">
        <SecHead
          idx="07"
          kicker="Where Ekal works"
          title="<em>One hundred thousand</em> villages across rural and tribal India and Nepal."
          blurb="Concentrations follow tribal belts and education-deficit districts identified by the Government of India. Every state lives at the edge of national averages on literacy, child nutrition, and school dropout."
        />
        <div className="geo-grid">
          <div className="geo-map">
            <IndiaMap />
          </div>
          <div className="geo-list">
            {data.geography.map((g, i) => (
              <div key={i} className="geo-row">
                <div className="name">{g.state}</div>
                <div className="bar"><span style={{width: (g.schools/max*100) + "%"}}></span></div>
                <div className="num">{g.schools.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function IndiaMap(){
  // Stylised abstract — concentric grid of dots forming an India-like silhouette region. Decorative placeholder for a real map.
  const dots = [];
  const w = 18, h = 24;
  // simple silhouette mask: define rows as [start, end] cell indices on grid of width w
  const mask = [
    [4,11],[3,12],[2,13],[2,14],[3,14],[3,14], // top (kashmir/punjab)
    [3,15],[3,15],[3,15],[3,16],[3,16],[3,16], // gangetic plain to north east
    [4,15],[4,14],[5,13],[5,12],[6,12],[6,11], // central deccan
    [7,11],[7,10],[8,10],[8,9],[9,9],[9,9],   // tapering to kanyakumari
  ];
  mask.forEach((row, y) => {
    for (let x = row[0]; x <= row[1]; x++){
      // weight by distance from "center of intensity" around central india
      const cx = 8, cy = 11;
      const d = Math.sqrt((x-cx)**2 + (y-cy)**2);
      const intensity = Math.max(0.15, 1 - d/12);
      dots.push({x, y, intensity});
    }
  });
  return (
    <svg viewBox="0 0 360 480" width="100%" height="100%" style={{display:'block'}}>
      <rect x="0" y="0" width="360" height="480" fill="transparent"/>
      {dots.map((d, i) => (
        <circle key={i}
          cx={20 + d.x * 18}
          cy={16 + d.y * 18}
          r={1.4 + d.intensity * 3.6}
          fill={d.intensity > 0.65 ? "#A8741A" : (d.intensity > 0.4 ? "#7A5210" : "#3A332C")}
          opacity={0.35 + d.intensity * 0.65}
        />
      ))}
      <text x="20" y="468" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="2" fill="#6B6357">○  EKAL FOOTPRINT · ILLUSTRATIVE</text>
    </svg>
  );
}

function Trust({ data }){
  return (
    <section id="transparency" className="trust-section">
      <div className="container">
        <SecHead
          idx="08"
          kicker="Transparency & Governance"
          title="Where every dollar goes — <em>and how we prove it.</em>"
          blurb="Ekal Global Foundation publishes audited financials annually. Independent third parties — Charity Navigator, GuideStar — have rated us at the highest tier for eight consecutive years. We are 501(c)(3) in the US, registered charities in five other countries, and 80G + FCRA compliant in India."
        />
        <div className="trust-grid">
          <div>
            <div className="eyebrow" style={{marginBottom:24}}><span className="dot"></span>Allocation of every $100 received</div>
            <div className="fin-bars">
              {data.finances.map((f, i) => (
                <div key={i} className={"fin-bar" + (i === 0 ? " acc" : "")}>
                  <div className="lab">{f.label}</div>
                  <div className="pct">{f.pct}%</div>
                  <div className="fin-bar-row"><span style={{width: f.pct + "%"}}></span></div>
                  <div className="note">{f.note}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="eyebrow" style={{marginBottom:24}}><span className="dot"></span>Recognition & compliance</div>
            <ul className="recog-list">
              {data.recognition.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
            <div style={{marginTop:32,display:'flex',gap:14,flexWrap:'wrap'}}>
              <a className="btn btn-outline" href="#">Audited financials (PDF) <span className="arrow">↗</span></a>
              <a className="btn btn-ghost" href="#">990 form ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trustees({ data }){
  return (
    <section id="trustees" className="trustees-section">
      <div className="container">
        <SecHead
          idx="09"
          kicker="Trustees & leadership"
          title="The diaspora <em>governs the diaspora's gift.</em>"
          blurb="Ekal Global is governed by a board of NRI volunteers — physicians, financiers, attorneys, technologists — who serve without compensation. Every founding donor receives direct access to the trustee responsible for their region."
        />
        <div className="trustees-grid">
          {data.trustees.map((t, i) => (
            <div key={i} className="trustee">
              <div className="trustee-port"></div>
              <div className="trustee-name">{t.name}</div>
              <div className="trustee-role">{t.role}</div>
              <div className="trustee-bio">{t.bio}</div>
              <div className="trustee-loc">{t.loc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Press({ data }){
  return (
    <section className="press-section">
      <div className="container press-row">
        <div className="press-label">As featured in</div>
        <div className="press-list">
          {data.press.map((p, i) => <span key={i}>{p}</span>)}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onGive }){
  return (
    <section className="final-cta">
      <div className="container">
        <div className="eyebrow" style={{marginBottom:24,display:'inline-block'}}><span className="dot"></span>Become a founding donor</div>
        <h2 className="display">A village is <em>watching for you</em> right now.</h2>
        <p className="lead">Pledge today. We will write to you within seven days with the name of the village your gift opens — its district, its tribal community, the name of its first teacher.</p>
        <div className="ctas">
          <button className="btn btn-primary" onClick={() => onGive()}>Make your pledge <span className="arrow">→</span></button>
          <a className="btn btn-outline" href="#trustees">Speak with a trustee</a>
        </div>
        <div className="tax">
          <span>US 501(c)(3) · tax-deductible</span>
          <span>UK Gift Aid eligible</span>
          <span>Canada CRA registered</span>
          <span>India 80G certified</span>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="name">Ekal Global Foundation</div>
            <div className="blurb">An umbrella body of Ekal Abhiyan — the largest grassroots education and rural-development movement in India and Nepal. A movement of volunteers, owned by no one.</div>
          </div>
          <div>
            <h5>Programs</h5>
            <ul>
              <li><a href="#programs">Child Education</a></li>
              <li><a href="#programs">Village Development</a></li>
              <li><a href="#programs">Digital Skills</a></li>
              <li><a href="#programs">Healthcare</a></li>
            </ul>
          </div>
          <div>
            <h5>About</h5>
            <ul>
              <li><a href="#mission">The movement</a></li>
              <li><a href="#trustees">Trustees</a></li>
              <li><a href="#transparency">Transparency</a></li>
              <li><a href="#">Annual report</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h5>Get in touch</h5>
            <ul>
              <li>Ekal Global Foundation</li>
              <li>103, Delhi Blue Apartments</li>
              <li>New Delhi 110029, India</li>
              <li>supportus@ekalglobal.org</li>
              <li>+91 98996 77050</li>
            </ul>
          </div>
        </div>
        <div className="foot-bot">
          <span>© 2026 Ekal Global Foundation · Reg. India · 501(c)(3) US · UK Charity Commission</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}

function StickyGiveBar({ visible, onGive, raised, goal, donors }){
  const pct = ((raised/goal)*100).toFixed(1);
  return (
    <div className={"give-bar" + (visible ? " show" : "")}>
      <div className="container give-bar-inner">
        <div className="pl">
          <b>The Bharat Initiative · ${(raised/1000000).toFixed(1)}M raised of $100M</b>
          <span>{pct}% to goal · {donors.toLocaleString()} founding donors and counting</span>
        </div>
        <div className="actions">
          <a href="#calculator" className="btn btn-outline" style={{borderColor:'rgba(245,241,232,0.4)',color:'var(--paper)'}}>See impact</a>
          <button className="btn btn-ochre" onClick={() => onGive()}>Give now <span className="arrow">→</span></button>
        </div>
      </div>
    </div>
  );
}


export { Tiers, Stories, Geography, IndiaMap, Trust, Trustees, Press, FinalCTA, Footer, StickyGiveBar };
