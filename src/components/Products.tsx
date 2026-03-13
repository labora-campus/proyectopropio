import React from 'react';
import './Products.css';

const products = [
  {
    id: 1,
    name: 'Camiseta Titular Oficial 24/25',
    price: '$79.999',
    badge: 'Nuevo',
  },
  {
    id: 2,
    name: 'Camiseta Suplente Oficial 24/25',
    price: '$79.999',
  },
  {
    id: 3,
    name: 'Camiseta Tercera Equipación',
    price: '$89.999',
    badge: 'Edición Limitada',
  },
  {
    id: 4,
    name: 'Remera de Entrenamiento',
    price: '$59.999',
  }
];

const Products: React.FC = () => {
  return (
    <section id="products" className="products section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Últimos <span className="highlight">Lanzamientos</span></h2>
          <p className="section-desc">Llevá los colores más hermosos del mundo a todos lados.</p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                {product.badge && <span className="product-badge">{product.badge}</span>}
                {/* CSS Mockup of the shirt */}
                <div className="product-mockup">
                  <div className="mockup-stripe"></div>
                  <span className="mockup-logo">CABJ</span>
                </div>
                
                <div className="product-overlay">
                  <button className="btn btn-primary btn-add">Agregar al Carrito</button>
                </div>
              </div>
              
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <span className="product-price">{product.price}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="products-action">
          <button className="btn btn-outline">Ver Todo el Catálogo</button>
        </div>
      </div>
    </section>
  );
};

export default Products;
