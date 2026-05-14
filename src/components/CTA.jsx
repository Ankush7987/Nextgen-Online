import { Phone, Rocket } from 'lucide-react';

export default function CTA() {
  return (
    <section className="container ctaBand reveal" id="contact">
      <div className="ctaIcon"><Rocket size={31} /></div>
      <div>
        <h2>Have a Project in Mind?</h2>
        <p>Let’s build something premium, scalable, and result-focused together.</p>
      </div>
      <div className="ctaActions">
        <a className="whiteButton" href="/start-project">Get Started <span>→</span></a>
        <a className="outlineButton" href="tel:+15551234567"><Phone size={17} /> Book a Call</a>
      </div>
    </section>
  );
}
