import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <h3>🌿 Gaia Bloemen</h3>
            <p>Fleurs séchées artisanales, composées à la main avec amour. Pour votre intérieur, vos événements et vos cadeaux.</p>
          </div>

          <div className="footer__col">
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Boutique</Link></li>
              <li><Link to="/gallery">Galerie</Link></li>
              <li><Link to="/about">À propos</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Infos</h4>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:hallo@gaiabloemen.be">hallo@gaiabloemen.be</a></li>
              <li><span style={{ color: 'rgba(255,255,255,0.5)' }}>Belgique</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          © {new Date().getFullYear()} Gaia Bloemen — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
