import React from 'react';
import './Services.css';

interface Service {
  number: string;
  title: string;
  description: string;
  benefits: string[];
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      number: '01',
      title: 'Software a Medida',
      description: 'Sistemas personalizados que se adaptan exactamente a los procesos de tu negocio.',
      benefits: ['Automatización de procesos', 'Mayor eficiencia operativa', 'Escalable con tu crecimiento']
    },
    {
      number: '02', 
      title: 'Tiendas Online',
      description: 'Plataformas de venta que convierten visitantes en clientes y aumentan tus ingresos.',
      benefits: ['Aumento de ventas', 'Gestión simplificada', 'Experiencia de compra optimizada']
    },
    {
      number: '03',
      title: 'Apps Móviles',
      description: 'Aplicaciones que conectan con tus clientes desde cualquier lugar y momento.',
      benefits: ['Mayor alcance', 'Fidelización de clientes', 'Disponibilidad 24/7']
    }
  ];

  return (
    <section id="servicios" className="services">
      <div className="container">
        <div className="services-header">
          <span className="services-badge">Servicios</span>
          <h2 className="services-title">
            Lo que hacemos
          </h2>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-header">
                <div className="service-number">{service.number}</div>
                <h3 className="service-title">{service.title}</h3>
              </div>
              <p className="service-description">{service.description}</p>
              <div className="service-benefits">
                {service.benefits.map((benefit, benefitIndex) => (
                  <span key={benefitIndex} className="benefit-item">
                    <i className="fas fa-check"></i>
                    {benefit}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;