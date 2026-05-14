import { Star } from 'lucide-react';
import { testimonials } from '../data/siteData.js';

export default function Testimonials() {
  return (
    <section className="sectionPad testimonialsSection">
      <div className="container">
        <div className="sectionTitle center reveal">
          <span>Clients Love Us</span>
          <h2>Trusted by Businesses & Students Worldwide</h2>
        </div>
        <div className="testimonialGrid">
          {testimonials.map(({ quote, name, role }, index) => (
            <article className="testimonialCard reveal" key={name}>
              <div className="stars" aria-label="5 star review">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
              </div>
              <p>“{quote}”</p>
              <div className="reviewer">
                <div className="avatar">{name.charAt(0)}</div>
                <div>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
