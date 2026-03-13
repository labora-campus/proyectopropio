import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-blob blob-1"></div>
        <div className="hero-blob blob-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="hero-subtitle">La pasión no se explica, se viste</span>
          <h1 className="hero-title">
            LA MITAD <br />
            <span className="highlight">MÁS UNO</span>
          </h1>
          <p className="hero-description">
            Descubrí la nueva colección de indumentaria oficial. Materiales premium, diseño exclusivo y toda la gloria del único grande.
          </p>
          <div className="hero-actions">
            <a href="#products" className="btn btn-primary">Ver Colección</a>
            <a href="#features" className="btn btn-outline">Saber más</a>
          </div>
        </div>
        
        <div className="hero-image-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="hero-image-circle"></div>
          {/* Implement a placeholder that looks premium using pure CSS while image loads or instead of image */}
          <div className="hero-shirt-mockup">
            <div className="shirt-logo">CABJ</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
