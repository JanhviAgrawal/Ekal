// Top bar + hero
import React, { useState, useEffect, useRef } from 'react';
import { Photo } from './Photo.jsx';

function BrandMark(){
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="11" y1="2" x2="11" y2="20" stroke="currentColor" strokeWidth="1.2"/>
      <line x1="2" y1="11" x2="20" y2="11" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="11" cy="11" r="1.6" fill="#A8741A"/>
    </svg>
  );
}

function TopBar({ onGive }){
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div className={"topbar" + (menu ? " menu-open" : "")}>
      <div className="container topbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark"><BrandMark /></span>
          <span className="brand-text">
            <span className="name">Ekal Global</span>
            <span className="sub">Foundation · est. 1986</span>
          </span>
        </a>
        <nav className="nav" onClick={() => setMenu(false)}>
          <a href="#mission">The Movement</a>
          <a href="#programs">Programs</a>
          <a href="#approach">Our Approach</a>
          <a href="#gallery">Gallery</a>
          <a href="#impact">Impact</a>
          <a href="#campaign">Bharat Initiative</a>
          <a href="#trustees">Trustees</a>
          <a href="#transparency">Transparency</a>
        </nav>
        <div className="topbar-actions">
          <button className="btn btn-ochre" onClick={() => onGive()}>
            Give <span className="arrow">→</span>
          </button>
          <button className="menu-btn" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(m => !m)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>
  );
}

function CountUp({ to, duration = 1600, suffix = "", prefix = "", format = (n) => n.toLocaleString() }){
  const [v, setV] = useState(0);
  const ref = useRef();
  useEffect(() => {
    let raf, started = false;
    const obs = new IntersectionObserver((e) => {
      if (e[0].isIntersecting && !started){
        started = true;
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setV(Math.round(to * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref}>{prefix}{format(v)}{suffix}</span>;
}

function Hero({ data, headline, onGive, raised, goal }){
  const r = raised ?? data.campaign.raised, g = goal ?? data.campaign.goal;
  const pct = Math.min(100, (r / g) * 100);
  return (
    <section className="hx" id="top">
      <div className="container hx-grid">
        <div className="hx-copy">
          <div className="hx-eyebrow"><span></span>The Bharat Initiative · A $100M Campaign</div>
          <h1 className="hx-title">
            {headline.split('|').map((line, i) => (
              <span key={i} className="hx-line" dangerouslySetInnerHTML={{__html: line + ' '}} />
            ))}
          </h1>
          <p className="hx-lead">India built you. Now help her build the children of her remotest villages. One teacher. One school. One hundred thousand villages.</p>
          <div className="hx-cta">
            <button className="btn btn-primary" onClick={() => onGive()}>Become a founding donor <span className="arrow">→</span></button>
            <a className="btn btn-outline" href="#impact">See the impact</a>
          </div>
        </div>
        <aside className="hx-card">
          <Photo src={data.images.hero} label="Ekal Vidyalaya" className="hx-photo" hideIfMissing />
          <div className="hx-card-top">Campaign progress</div>
          <div className="hx-raised">${(r/1e6).toFixed(1)}M <small>raised of ${(g/1e6).toFixed(0)}M</small></div>
          <div className="hx-bar"><span style={{width: pct + '%'}}></span></div>
          <div className="hx-meta"><span>{pct.toFixed(1)}% to goal</span><span>{data.campaign.donors.toLocaleString()} donors</span></div>
          <div className="hx-card-note">$365 — a dollar a day — opens one school for a year, reaching ~30 children.</div>
          <button className="btn btn-ochre" onClick={() => onGive(365, 'once')}>Open a school · $365 <span className="arrow">→</span></button>
        </aside>
      </div>
      <div className="container">
        <div id="impact" className="hx-stats">
          {data.stats.map((s, i) => (
            <div key={i} className="hx-stat"><div className="v">{s.value}</div><div className="l">{s.label}</div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CampaignBar({ data, raised, goal, onGive }){
  const pct = Math.min(100, (raised / goal) * 100);
  const fmtUSD = (n) => "$" + n.toLocaleString("en-US");
  return (
    <section className="campaign" id="campaign">
      <div className="container">
        <div>
          <div className="label">The Bharat Initiative · 2025–2027</div>
          <div className="head">A $100,000,000 commitment to fund 50,000 new Ekal Vidyalayas — reaching one and a half million more children by 2027.</div>
          <div className="progress"><span style={{width: pct + "%"}}></span></div>
          <div className="progress-meta">
            <span><b>{fmtUSD(raised)}</b> raised of {fmtUSD(goal)} goal</span>
            <span><b>{data.campaign.donors.toLocaleString()}</b> founding donors · {pct.toFixed(1)}% to goal</span>
          </div>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:10,minWidth:220}}>
          <div className="mono" style={{color:'rgba(245,241,232,0.7)'}}>Pledge in any currency</div>
          <button className="btn btn-ochre" onClick={() => onGive && onGive()}>Join the campaign <span className="arrow">→</span></button>
        </div>
      </div>
    </section>
  );
}


export { TopBar, Hero, CampaignBar, CountUp, BrandMark };
