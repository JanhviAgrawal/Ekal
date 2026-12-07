import React, { useState } from 'react';

function Photo({ src, label = '', className = '', hideIfMissing = false, alt }){
  const [failed, setFailed] = useState(false);
  if (failed && hideIfMissing) return null;
  return (
    <div className={'photo ' + className}>
      {!failed && <img src={src} alt={alt ?? label} loading="lazy" onError={() => setFailed(true)} />}
      {failed && <span className="ph">○ Add photo · {label}</span>}
    </div>
  );
}

function BackToTop(){
  const [show, setShow] = useState(false);
  React.useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button className={'to-top' + (show ? ' show' : '')} aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 15V3M3.5 8.5L9 3l5.5 5.5"/></svg>
    </button>
  );
}

export { Photo, BackToTop };
