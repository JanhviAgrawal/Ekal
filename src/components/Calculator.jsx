import React, { useState } from 'react';
import { SecHead } from './Pillars.jsx';
// Impact calculator
function Calculator({ data, onGive }){
  const [amount, setAmount] = useState(2500);
  const [freq, setFreq] = useState("once");
  const annual = freq === "once" ? amount : amount * 12;

  // Per-school cost ~$365 (ekal classic). Children/school ~30. Years assume 5-yr durability of intervention.
  const COST_PER_SCHOOL = 365;
  const CHILDREN_PER_SCHOOL = 30;

  const schools = Math.floor(annual / COST_PER_SCHOOL);
  const children = schools * CHILDREN_PER_SCHOOL;
  const villages = schools; // one Vidyalaya per village

  const presets = [365, 1825, 5000, 25000, 100000];

  return (
    <section className="calc-section" id="calculator">
      <div className="container">
        <SecHead
          idx="04"
          kicker="Your impact"
          title="See exactly <em>what your gift builds.</em>"
          blurb="Ekal's per-school economics are unusually transparent. $365 — a dollar a day — funds an entire one-teacher school for one year, reaching roughly thirty children in a village the formal system has never reached."
        />
        <div className="calc">
          <div className="calc-controls">
            <div>
              <div className="eyebrow" style={{marginBottom:14}}><span className="dot"></span>I would like to give</div>
              <div className="calc-amount-display">
                <span className="currency">USD</span>
                <span className="num">{amount.toLocaleString()}</span>
                <span className="freq">/ {freq === "once" ? "one time" : "month"}</span>
              </div>
            </div>
            <input type="range" className="calc-slider" min="100" max="250000" step="100" value={amount} onChange={e => setAmount(Number(e.target.value))} />
            <div className="calc-presets">
              {presets.map(p => (
                <button key={p} className={amount === p ? "on" : ""} onClick={() => setAmount(p)}>${p.toLocaleString()}</button>
              ))}
              <button className={freq === "once" ? "on" : ""} onClick={() => setFreq("once")}>One time</button>
              <button className={freq === "monthly" ? "on" : ""} onClick={() => setFreq("monthly")}>Monthly</button>
            </div>
            <div className="mono" style={{lineHeight:1.6}}>
              Ekal Global Foundation is a 501(c)(3) in the United States. Your gift is tax-deductible to the full extent of the law. EIN: 56-2230859.
            </div>
            <button className="btn btn-primary" style={{alignSelf:'flex-start'}} onClick={() => onGive && onGive(amount, freq)}>Give ${amount.toLocaleString()} {freq === "monthly" ? "/month" : "now"} <span className="arrow">→</span></button>
          </div>
          <div className="calc-impact">
            <h4>What your gift makes possible · per year</h4>
            <div className="row">
              <div className="v">{schools.toLocaleString()}</div>
              <div className="l"><b>Ekal Vidyalayas</b> funded for one full academic year, including teacher honorarium, materials, and tablet content.</div>
            </div>
            <div className="row">
              <div className="v">{children.toLocaleString()}</div>
              <div className="l"><b>Children educated</b> — average enrolment of thirty per Vidyalaya, ages four to fourteen.</div>
            </div>
            <div className="row">
              <div className="v">{villages.toLocaleString()}</div>
              <div className="l"><b>Villages reached</b>, each connected to a Gramothan Resource Centre for healthcare and livelihood support.</div>
            </div>
            <div className="row">
              <div className="v">{Math.floor(annual / 30000).toLocaleString()}</div>
              <div className="l"><b>Anchals adopted</b> when your gift compounds with others — a cluster of thirty villages transformed together.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export { Calculator };
