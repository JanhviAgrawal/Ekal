import React, { useState, useEffect } from 'react';
// Donate modal — minimal, premium, real interactivity
function DonateModal({ open, onClose, initialAmount = 2500, initialFreq = 'once', donateUrl = '' }){
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(2500);
  const [freq, setFreq] = useState("once");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("United States");
  const [touched, setTouched] = useState(false);
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const detailsOk = name.trim().length > 1 && emailOk;

  useEffect(() => {
    if (open) { setAmount(initialAmount); setFreq(initialFreq); setTouched(false); }
  }, [open, initialAmount, initialFreq]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const proceed = () => {
    setTouched(true);
    if (!detailsOk) return;
    if (donateUrl) {
      const u = new URL(donateUrl, window.location.href);
      u.searchParams.set('amount', amount); u.searchParams.set('freq', freq);
      u.searchParams.set('name', name); u.searchParams.set('email', email);
      window.location.href = u.toString();
      return;
    }
    setStep(3);
  };

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else { document.body.style.overflow = ""; setStep(1); }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div role="dialog" aria-modal="true" aria-label="Make a gift" style={{position:'fixed',inset:0,zIndex:100,overflowY:'auto',display:'grid',placeItems:'center',padding:24,background:'rgba(26,23,20,0.55)',backdropFilter:'blur(8px)'}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:'var(--paper)',width:'min(640px,100%)',padding:48,position:'relative',border:'1px solid var(--rule)'}}>
        <button onClick={onClose} style={{position:'absolute',top:18,right:20,fontFamily:'var(--mono)',fontSize:11,letterSpacing:'0.18em',color:'var(--ink-3)',textTransform:'uppercase'}}>Close ✕</button>
        <div className="eyebrow" style={{marginBottom:16}}><span className="dot"></span>Step {step} of 3 · The Bharat Initiative</div>

        {step === 1 && (
          <div>
            <h3 className="display" style={{fontSize:42,lineHeight:1,marginBottom:24}}>Choose your gift</h3>
            <p className="body" style={{marginBottom:28,color:'var(--ink-2)'}}>Every gift goes through Ekal Global Foundation, a registered 501(c)(3). You will receive a tax receipt within 24 hours.</p>
            <div className="calc-amount-display" style={{marginBottom:20}}>
              <span className="currency">USD</span>
              <span className="num" style={{fontSize:80}}>{amount.toLocaleString()}</span>
              <span className="freq">/ {freq === "once" ? "one time" : "month"}</span>
            </div>
            <input type="range" className="calc-slider" min="100" max="100000" step="100" value={amount} onChange={e=>setAmount(Number(e.target.value))} style={{marginBottom:16}}/>
            <div className="calc-presets" style={{marginBottom:24}}>
              {[365, 1825, 5000, 25000].map(p => (
                <button key={p} className={amount===p?"on":""} onClick={()=>setAmount(p)}>${p.toLocaleString()}</button>
              ))}
              <button className={freq==="once"?"on":""} onClick={()=>setFreq("once")}>One time</button>
              <button className={freq==="monthly"?"on":""} onClick={()=>setFreq("monthly")}>Monthly</button>
            </div>
            <div style={{padding:'16px 18px',background:'var(--paper-2)',borderLeft:'2px solid var(--ochre)',marginBottom:24}}>
              <div className="mono" style={{marginBottom:6,color:'var(--ink-3)'}}>Your gift opens</div>
              <div className="figure" style={{fontFamily:'var(--serif)',fontSize:24,color:'var(--ink)'}}>{Math.floor(amount/365).toLocaleString()} schools · {(Math.floor(amount/365)*30).toLocaleString()} children for one year</div>
            </div>
            <button className="btn btn-primary" onClick={()=>setStep(2)} style={{width:'100%',justifyContent:'center'}}>Continue <span className="arrow">→</span></button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3 className="display" style={{fontSize:42,lineHeight:1,marginBottom:24}}>Your details</h3>
            <p className="body" style={{marginBottom:28,color:'var(--ink-2)'}}>We will send you the name and district of the village your gift opens within seven days.</p>
            <div style={{display:'flex',flexDirection:'column',gap:16}}>
              <Input label="Full name" value={name} onChange={setName} error={touched && name.trim().length < 2 ? "Please enter your name" : ""}/>
              <Input label="Email" value={email} onChange={setEmail} type="email" error={touched && !emailOk ? "Please enter a valid email" : ""}/>
              <Select label="Country of residence" value={country} onChange={setCountry} options={["United States","United Kingdom","Canada","Singapore","UAE","Australia","India","Other"]}/>
            </div>
            <div style={{display:'flex',gap:10,marginTop:28}}>
              <button className="btn btn-outline" onClick={()=>setStep(1)} style={{flex:1,justifyContent:'center'}}>← Back</button>
              <button className="btn btn-primary" onClick={proceed} style={{flex:2,justifyContent:'center'}}>Continue to payment <span className="arrow">→</span></button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3 className="display" style={{fontSize:42,lineHeight:1,marginBottom:16}}>Thank you, {name || "founding donor"}.</h3>
            <p className="lead" style={{marginBottom:28}}>You have just opened a school. A trustee from {country === "India" ? "Delhi" : country} will be in touch within seven days with the name of the village, its district, and the name of its first teacher.</p>
            <div style={{padding:'24px 28px',background:'var(--ink)',color:'var(--paper)',marginBottom:24}}>
              <div className="mono" style={{color:'var(--ochre-soft)',marginBottom:10}}>Your contribution</div>
              <div style={{fontFamily:'var(--serif)',fontSize:48,lineHeight:1,letterSpacing:'-0.02em'}}>${amount.toLocaleString()} <span style={{fontSize:14,fontFamily:'var(--mono)',color:'rgba(245,241,232,0.6)',letterSpacing:'0.16em',textTransform:'uppercase'}}>/ {freq}</span></div>
              <div className="mono" style={{color:'rgba(245,241,232,0.6)',marginTop:12}}>Receipt sent to {email || "your email"} · EIN 56-2230859</div>
            </div>
            {import.meta.env.DEV && <div className="mono" style={{marginBottom:14,color:'var(--crimson)'}}>Demo only — no payment was taken. Set campaign.donateUrl in src/data.js to connect a real payment page.</div>}
            <button className="btn btn-primary" onClick={onClose} style={{width:'100%',justifyContent:'center'}}>Return to site</button>
          </div>
        )}
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type="text", error="" }){
  return (
    <label style={{display:'flex',flexDirection:'column',gap:6}}>
      <span className="mono" style={{color:'var(--ink-3)'}}>{label}</span>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} style={{padding:'12px 0',border:'none',borderBottom:'1px solid var(--ink)',background:'transparent',fontFamily:'var(--serif)',fontSize:20,color:'var(--ink)',outline:'none'}}/>
      {error && <span className="mono" style={{color:'var(--crimson)'}}>{error}</span>}
    </label>
  );
}

function Select({ label, value, onChange, options }){
  return (
    <label style={{display:'flex',flexDirection:'column',gap:6}}>
      <span className="mono" style={{color:'var(--ink-3)'}}>{label}</span>
      <select value={value} onChange={e=>onChange(e.target.value)} style={{padding:'12px 0',border:'none',borderBottom:'1px solid var(--ink)',background:'transparent',fontFamily:'var(--serif)',fontSize:20,color:'var(--ink)',outline:'none',appearance:'none'}}>
        {options.map(o=><option key={o}>{o}</option>)}
      </select>
    </label>
  );
}


export { DonateModal };
