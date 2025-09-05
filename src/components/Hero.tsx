import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Transformamos Ideas en 
            <span className="hero-highlight"> Soluciones Digitales</span>
          </h1>
          
          <p className="hero-subtitle">
            Desarrollo de software a medida, e-commerce y aplicaciones móviles 
            que impulsan el crecimiento de tu negocio.
          </p>
          
          <div className="hero-actions">
            <a href="#contacto" className="btn btn-primary hero-btn">
              <i className="fas fa-arrow-right"></i>
              Cotizar Proyecto
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;