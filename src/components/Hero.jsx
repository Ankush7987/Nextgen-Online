import { CheckCircle2, PlayCircle } from 'lucide-react';
import { heroBadges } from '../data/siteData.js';
import HeroDashboard from './HeroDashboard.jsx';

export default function Hero() {
  return (
    <section className="heroSection sectionPad" id="home">
      <div className="heroGlow one" />
      <div className="heroGlow two" />
      <div className="container heroGrid">
        <div className="heroCopy reveal">
          <div className="eyebrow">Premium Digital Solutions That Drive Real Growth</div>
          <h1>We Build Premium Digital Experiences That <span>Grow Your Business</span></h1>
          <p>
            From high-performing websites and student IT projects to SEO, testing,
            3D animated UI, and data solutions — we deliver scalable digital products
            that look premium and perform beautifully.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="/start-project">Start Your Project <span>→</span></a>
            <a className="secondaryButton" href="#services">Explore Services <PlayCircle size={18} /></a>
          </div>
          <div className="trustRow">
            {heroBadges.map((badge) => (
              <span key={badge}><CheckCircle2 size={17} /> {badge}</span>
            ))}
          </div>
        </div>
        <HeroDashboard />
      </div>
    </section>
  );
}
