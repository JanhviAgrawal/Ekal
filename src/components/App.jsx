import React, { useState, useEffect } from 'react';
import EKAL_DATA from '../data.js';
import { useTweaks, TweaksPanel, TweakSection, TweakSlider, TweakToggle, TweakText } from '../tweaks-panel.jsx';
import { TopBar, Hero, CampaignBar } from './Hero.jsx';
import { Mission, Pillars } from './Pillars.jsx';
import { Approach, Gallery } from './About.jsx';
import { BackToTop } from './Photo.jsx';
import { Calculator } from './Calculator.jsx';
import { Tiers, Stories, Geography, Trust, Trustees, Press, FinalCTA, Footer, StickyGiveBar } from './Sections.jsx';
import { DonateModal } from './Donate.jsx';

// App entry — orchestrates layout + tweaks + scroll behavior
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "headline": "The next India|will not be built|in the cities. <em>It is being built</em>|in one hundred thousand villages.|<em>Help us finish the work.</em>",
  "raised": 38420000,
  "goal": 100000000,
  "accentHue": 62,
  "darkHero": false,
  "showCampaignBar": true
}/*EDITMODE-END*/;

function App(){
  const data = EKAL_DATA;
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [donateOpen, setDonateOpen] = useState(false);
  const [gift, setGift] = useState({ amount: 2500, freq: 'once' });
  const [showSticky, setShowSticky] = useState(false);

  // Apply accent hue
  useEffect(() => {
    const h = tweaks.accentHue;
    document.documentElement.style.setProperty('--ochre', `oklch(0.66 0.16 ${h})`);
    document.documentElement.style.setProperty('--ochre-deep', `oklch(0.50 0.14 ${h})`);
    document.documentElement.style.setProperty('--ochre-soft', `oklch(0.84 0.11 ${h})`);
  }, [tweaks.accentHue]);

  // Scroll-driven reveal + sticky give bar
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

    const onScroll = () => setShowSticky(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll); };
  });

  // onGive() opens the modal; onGive(amount, freq) opens it prefilled.
  const onGive = (amount, freq) => {
    if (typeof amount === 'number') setGift({ amount: Math.min(Math.max(amount, 100), 100000), freq: freq || 'once' });
    setDonateOpen(true);
  };

  return (
    <>
      <TopBar onGive={onGive} />
      <Hero data={data} headline={tweaks.headline} onGive={onGive} raised={tweaks.raised} goal={tweaks.goal} />
      {tweaks.showCampaignBar && <CampaignBar data={data} raised={tweaks.raised} goal={tweaks.goal} onGive={onGive} />}
      <Mission data={data} />
      <Pillars data={data} />
      <Approach data={data} />
      <Gallery data={data} />
      <Calculator data={data} onGive={onGive} />
      <Tiers data={data} onGive={onGive} />
      <Stories data={data} />
      <Geography data={data} />
      <Trust data={data} />
      <Trustees data={data} />
      <Press data={data} />
      <FinalCTA onGive={onGive} />
      <Footer />
      <StickyGiveBar visible={showSticky && !donateOpen} onGive={onGive} raised={tweaks.raised} goal={tweaks.goal} donors={data.campaign.donors} />
      <BackToTop />
      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} initialAmount={gift.amount} initialFreq={gift.freq} donateUrl={data.campaign.donateUrl} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Hero" />
        <TweakText label="Headline (| line break, <em></em> accent)" value={tweaks.headline} onChange={v => setTweak('headline', v)} />
        <TweakSection label="Campaign progress" />
        <TweakSlider label="Raised ($M)" min={0} max={100} step={1} unit="M" value={Math.round(tweaks.raised/1000000)} onChange={v => setTweak('raised', v*1000000)} />
        <TweakSlider label="Goal ($M)" min={10} max={500} step={10} unit="M" value={Math.round(tweaks.goal/1000000)} onChange={v => setTweak('goal', v*1000000)} />
        <TweakToggle label="Campaign bar" value={tweaks.showCampaignBar} onChange={v => setTweak('showCampaignBar', v)} />
        <TweakSection label="Aesthetic" />
        <TweakSlider label="Accent hue" min={0} max={360} step={5} unit="°" value={tweaks.accentHue} onChange={v => setTweak('accentHue', v)} />
      </TweaksPanel>
    </>
  );
}

export default App;
