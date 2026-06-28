// OrderForm.jsx
import { useState } from 'react';
import { flavors } from './flavors';

const INITIAL_FORM = { name: '', flavor: flavors[0].name, notes: '' };

export default function OrderForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [successMessage, setSuccessMessage] = useState('');

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;

    // In a real app this would POST to a backend. Here we just confirm
    // visually so the demo feels complete end to end.
    setSuccessMessage(`Thanks, ${form.name}! Your order will be ready in 15 minutes.`);
    setForm(INITIAL_FORM);

    setTimeout(() => setSuccessMessage(''), 5000);
  }

  return (
    <section className="section" id="order">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Order ahead</span>
          <h2>Skip the line, pick a time</h2>
        </div>

        <form className="order-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </div>

          <div className="form-row">
            <label htmlFor="flavor">Flavor</label>
            <select
              id="flavor"
              value={form.flavor}
              onChange={(e) => update('flavor', e.target.value)}
            >
              {flavors.map((f) => (
                <option key={f.id} value={f.name}>{f.name}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="notes">Notes (optional)</label>
            <textarea
              id="notes"
              placeholder="Any allergies or special requests?"
              value={form.notes}
              onChange={(e) => update('notes', e.target.value)}
            />
          </div>

          <button type="submit" className="form-submit">Place order</button>

          {successMessage && (
            <p className="form-success visible">{successMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
}
