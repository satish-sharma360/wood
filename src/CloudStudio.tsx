import { useEffect, useState } from 'react';
import { useGlobalStyles } from './styles';
import TopNav from './components/TopNav';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Services from './components/Services';
import Methodology from './components/Methodology';
import Works from './components/Works';
import Press from './components/Press';
import Inquire from './components/Inquire';
import CurtainMenu from './components/CurtainMenu';

export default function CloudStudio() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { useGlobalStyles(); }, []);

  return (
    <div className="cs-root">
      <div className="cs-glow" style={{ width: 600, height: 600, top: -200, right: -100 }} />
      <div className="cs-glow" style={{ width: 500, height: 500, top: '60vh', left: -150, animationDelay: '2s' }} />

      <TopNav onOpenMenu={() => setMenuOpen(true)} />
      <Hero />
      <Manifesto />
      <Services />
      <Methodology />
      <Works />
      <Press />
      <Inquire />
      <CurtainMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
