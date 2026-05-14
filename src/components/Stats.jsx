import { stats } from '../data/siteData.js';

export default function Stats() {
  return (
    <section className="statsSection reveal">
      <div className="container statsCard">
        {stats.map(({ value, label, icon: Icon }) => (
          <div className="statItem" key={label}>
            <Icon size={31} />
            <div>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
