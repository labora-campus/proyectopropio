import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <h3 className="footer-logo">
            CABJ <span>Store</span>
          </h3>
          <p className="footer-desc">
            Vistiendo a la pasión más grande del mundo. Indumentaria 100% original. Del barrio de La Boca para todo el universo.
          </p>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-heading">Categorías</h4>
          <ul className="footer-links">
            <li><a href="#">Juego</a></li>
            <li><a href="#">Entrenamiento</a></li>
            <li><a href="#">Moda</a></li>
            <li><a href="#">Accesorios</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-heading">Soporte</h4>
          <ul className="footer-links">
            <li><a href="#">Envíos y Entregas</a></li>
            <li><a href="#">Devoluciones</a></li>
            <li><a href="#">Guía de Talles</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4 className="footer-heading">Newsletter</h4>
          <p className="footer-desc">Suscribite para recibir acceso anticipado a novedades y descuentos exclusivos.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Tu email" aria-label="Email" />
            <button type="submit" className="btn btn-primary">Unirse</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>&copy; {new Date().getFullYear()} CABJ Store. Todos los derechos reservados.</p>
          <div className="footer-socials">
            <a href="#">FB</a>
            <a href="#">TW</a>
            <a href="#">IG</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
