// main.js
// Interactivity for the static HTML version of the Crème & Co. site:
// mobile nav toggle, "add to order" cart count, and order form submission.

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initAddToOrder();
  initOrderForm();
});

/* ---------- Mobile nav toggle ---------- */
function initMobileNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  if (!nav || !toggle) return;

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.textContent = isOpen ? '✕' : '☰';
  });

  // Close menu after tapping a link (better mobile UX)
  nav.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
}

/* ---------- Flavor card "Add to order" buttons ---------- */
function initAddToOrder() {
  const buttons = document.querySelectorAll('.flavor-card button');
  let cartCount = 0;

  buttons.forEach((btn) => {
    const originalLabel = btn.textContent;
    btn.addEventListener('click', () => {
      cartCount += 1;
      const card = btn.closest('.flavor-card');
      const flavorName = card?.querySelector('h3')?.textContent || 'Item';

      btn.textContent = 'Added ✓';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = originalLabel;
        btn.disabled = false;
      }, 1200);

      console.log(`${flavorName} added to order. Cart total: ${cartCount}`);
    });
  });
}

/* ---------- Order form submission ---------- */
function initOrderForm() {
  const form = document.getElementById('orderForm');
  const successMessage = document.getElementById('orderSuccess');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    if (!name) {
      form.name.focus();
      return;
    }

    // In a real app this would POST to a backend. Here we just confirm
    // visually so the static demo feels complete end to end.
    successMessage.classList.add('visible');
    successMessage.textContent = `Thanks, ${name}! Your order will be ready in 15 minutes.`;
    form.reset();

    setTimeout(() => successMessage.classList.remove('visible'), 5000);
  });
}
