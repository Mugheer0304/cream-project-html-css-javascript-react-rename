// Footer.jsx

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <h3>Crème & Co.</h3>
          <p>Small-batch cream desserts, made fresh daily near you.</p>
        </div>
        <div className="footer-col">
          <a href="#menu">Menu</a>
          <a href="#story">Our story</a>
          <a href="#order">Order ahead</a>
        </div>
        <div className="footer-col">
          <a href="mailto:hello@creme.co">hello@creme.co</a>
          <a href="tel:+15550100000">+1 (555) 010-0000</a>
        </div>
      </div>
      <div className="container footer-bottom">
        © 2026 Crème & Co. Demo site — not a real shop.
      </div>
    </footer>
  );
}
