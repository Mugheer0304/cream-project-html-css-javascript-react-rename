// Hero.jsx

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="drip-row" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="drip"></span>
        ))}
      </div>
      <div className="container hero-inner">
        <div>
          <span className="eyebrow">Small batch · made daily</span>
          <h1>
            Cream, churned <em>slow</em>, served <em>cold</em>.
          </h1>
          <p className="lead">
            Custards, soft-serve, and panna cotta made fresh every morning from
            grass-fed cream — no stabilizers, no shortcuts.
          </p>
          <div className="hero-actions">
            <a href="#menu" className="btn btn-primary">See the menu</a>
            <a href="#story" className="btn btn-outline">Our story</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">🍦</div>
      </div>
    </section>
  );
}
