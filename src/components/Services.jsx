import { ArrowRight, Sparkles } from 'lucide-react';
import { services } from '../data/siteData.js';

function handleTiltMove(event) {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((centerY - y) / centerY) * 7;
  const rotateY = ((x - centerX) / centerX) * 7;

  card.style.setProperty('--mouse-x', `${x}px`);
  card.style.setProperty('--mouse-y', `${y}px`);
  card.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-9px) scale(1.015)`;
}

function resetTilt(event) {
  const card = event.currentTarget;
  card.style.transform = '';
  card.style.removeProperty('--mouse-x');
  card.style.removeProperty('--mouse-y');
}

function getServiceLink(title) {
  if (title === 'Sales Data Solutions') return '/sales-data-solutions';
  if (title === 'Final Year IT Projects') return '/final-year-it-projects';
  if (title === 'App Testing & Bug Fixing') return '/app-testing-bug-fixing';
  if (title === 'SEO & Website Management') return '/seo-website-management';
  return '/start-project';
}

export default function Services() {
  return (
    <section className="sectionPad" id="services">
      <div className="container">
        <div className="sectionTitle center reveal">
          <span>Our Services</span>
          <h2>End-to-End Digital Solutions</h2>
          <p>
            Everything you need to build, launch, manage, and grow your online presence.
          </p>
        </div>

        <div className="servicesGrid">
          {services.map(({ title, description, icon: Icon }) => (
            <article
              className="serviceCard reveal tiltCard"
              key={title}
              onMouseMove={handleTiltMove}
              onMouseLeave={resetTilt}
            >
              <div className="cardGlow" aria-hidden="true" />

              <div className="iconBox">
                <Icon size={28} />
              </div>

              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>

              <a href={getServiceLink(title)} aria-label={`Learn more about ${title}`}>
                <ArrowRight size={19} />
              </a>
            </article>
          ))}
        </div>

        <div className="featureRibbon reveal">
          <div className="newTag">NEW</div>

          <div className="ribbonIcon">
            <Sparkles size={24} />
          </div>

          <div>
            <h3>3D Animated UI Websites</h3>
            <p>
              Immersive, interactive websites built with Three.js, GSAP, and ScrollTrigger
              for premium brands.
            </p>
          </div>

          <a href="#work">
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}