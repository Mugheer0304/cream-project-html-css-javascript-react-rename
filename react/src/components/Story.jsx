// Story.jsx

const STATS = [
  { num: '6', label: 'years churning' },
  { num: '12', label: 'flavors in rotation' },
  { num: '0', label: 'stabilizers used' },
];

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="container story-inner">
        <div className="story-art" aria-hidden="true">🥛</div>
        <div>
          <span className="eyebrow">Since 2018</span>
          <h2>We only do one thing — cream, done properly</h2>
          <p>
            Crème & Co. started as a single market stall with one cooler and
            three flavors. We still churn in small batches, still source cream
            from the same family dairy an hour outside the city, and still
            taste every batch before it goes out the door.
          </p>
          <div className="stat-row">
            {STATS.map((s) => (
              <div key={s.label}>
                <span className="stat-num">{s.num}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
