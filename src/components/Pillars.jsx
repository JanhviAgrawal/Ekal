import React from 'react';
import { Photo } from './Photo.jsx';
// Mission, Pillars
function SecHead({ idx, kicker, title, blurb }){
  return (
    <div className="sec-head">
      <div className="meta">
        <div className="idxmark"><span className="num">§ {idx}</span><span>{kicker}</span></div>
      </div>
      <div>
        <h2 className="display" dangerouslySetInnerHTML={{__html: title}} />
        {blurb && <p className="lead" style={{marginTop:24,maxWidth:'56ch'}}>{blurb}</p>}
      </div>
    </div>
  );
}

function Mission({ data }){
  return (
    <section id="mission" className="container">
      <SecHead
        idx="01"
        kicker="The Movement"
        title="A school <em>under a tree.</em> A teacher <em>from the village.</em> A child who would not otherwise be reached."
        blurb="Ekal began with a single conviction Swami Vivekananda put into words a century earlier: if a child cannot come to school, the school must come to her. From one classroom in tribal Bihar, the movement now spans more than 100,000 villages — the largest grassroots education initiative in India."
      />
      <div className="mission-grid reveal">
        <Photo src={data.images.gallery[3].src} label="Ekal village" className="mission-photo" hideIfMissing />
        <div className="mission-facts">
          {data.stats.slice(0, 3).map((st, i) => (
            <div key={i} className="fact">
              <div className="v">{st.value}</div>
              <div><div className="l">{st.label}</div><div className="sub">{st.sub}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pillars({ data }){
  return (
    <section id="programs" className="container pillars">
      <SecHead
        idx="02"
        kicker="Four key projects"
        title="Education is the entry. <em>Holistic village transformation</em> is the destination."
        blurb="Every Ekal Vidyalaya is the seed of an integrated programme: child education, village development, digital skills and healthcare. The schoolhouse becomes the village's connective tissue."
      />
      <div>
        {data.pillars.map((p, i) => (
          <div key={i} className="pillar reveal">
            <div className="tag">{p.tag}</div>
            <div className="heading">
              <span className="deva">{p.hindi}</span>
              <h3>{p.title}</h3>
            </div>
            <div className="body">
              <Photo src={data.images.pillars[i]} label={p.title} className="pillar-photo" hideIfMissing />
              <p className="lede">{p.lede}</p>
              <p>{p.body}</p>
            </div>
            <div className="figure-block">
              <div className="num">{p.figure}</div>
              <div className="lab">{p.figureLabel}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


export { SecHead, Mission, Pillars };
