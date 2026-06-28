// Menu.jsx
import { useState } from 'react';
import { flavors } from './flavors';

export default function Menu({ onAddToOrder }) {
  return (
    <section className="section" id="menu">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Today's flavors</span>
          <h2>Made this morning, gone by evening</h2>
        </div>
        <div className="menu-grid">
          {flavors.map((flavor) => (
            <FlavorCard key={flavor.id} flavor={flavor} onAdd={onAddToOrder} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlavorCard({ flavor, onAdd }) {
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    onAdd(flavor);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="flavor-card">
      <span className="flavor-emoji" aria-hidden="true">{flavor.emoji}</span>
      <h3>{flavor.name}</h3>
      <p>{flavor.description}</p>
      <span className="flavor-price">${flavor.price.toFixed(2)}</span>
      <button onClick={handleClick} disabled={justAdded}>
        {justAdded ? 'Added ✓' : 'Add to order'}
      </button>
    </div>
  );
}
