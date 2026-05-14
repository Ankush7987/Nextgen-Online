import { processSteps } from '../data/siteData.js';

export default function Process() {
  return (
    <section className="sectionPad processSection" id="process">
      <div className="container">
        <div className="sectionTitle center reveal">
          <span>Our Process</span>
          <h2>Simple. Transparent. Effective.</h2>
        </div>
        <div className="processGrid">
          {processSteps.map(({ number, title, text, icon: Icon }) => (
            <article className="processCard reveal" key={number}>
              <div className="processIcon"><Icon size={27} /></div>
              <small>{number}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
