import React from 'react';
import { SecHead } from './Pillars.jsx';
import { Photo } from './Photo.jsx';

function Approach({ data }){
  return (
    <section id="approach" className="container approach">
      <SecHead idx="03" kicker="What makes us different" title="Owned by volunteers. <em>Driven by the wisdom of the village.</em>" blurb={data.ethos} />
      <div className="approach-grid reveal">
        <div className="approach-col">
          <div className="eyebrow"><span className="dot"></span>Vision</div>
          <p className="approach-vision">{data.vision}</p>
          <div className="eyebrow" style={{marginTop:36}}><span className="dot"></span>Ekal ethos</div>
          <ul className="approach-values">{data.ethosValues.map((v, i) => <li key={i}>{v}</li>)}</ul>
        </div>
        <div className="approach-col">
          <div className="eyebrow"><span className="dot"></span>Mission</div>
          <ol className="approach-mission">
            {data.mission.map((m, i) => <li key={i}><span className="n">{String(i+1).padStart(2,'0')}</span><span>{m}</span></li>)}
          </ol>
        </div>
      </div>
      <figure className="pedagogy reveal">
        <blockquote>&ldquo;{data.pedagogy.quote}&rdquo;</blockquote>
        <figcaption>— {data.pedagogy.by}</figcaption>
        <p>{data.pedagogy.body}</p>
      </figure>
    </section>
  );
}

function Gallery({ data }){
  return (
    <section id="gallery" className="container gallery">
      <SecHead idx="—" kicker="In pictures" title="Life in an <em>Ekal village.</em>" />
      <div className="gallery-grid">
        {data.images.gallery.map((g, i) => (
          <figure key={i} className={'gal reveal g' + (i + 1)}>
            <Photo src={g.src} label={g.caption} />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export { Approach, Gallery };
