import React, { useState } from 'react';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitMessage('¡Gracias por tu mensaje! Te contactaremos pronto.');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'hola@zenbytes.com',
      link: 'mailto:hola@zenbytes.com'
    },
    {
      icon: 'fab fa-whatsapp',
      title: 'WhatsApp',
      value: '+56 9 1234 5678',
      link: 'https://wa.me/56912345678'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Ubicación',
      value: 'Chile',
      link: '#'
    }
  ];

  return (
    <section id="contacto" className="contact section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Hablemos de tu <span className="text-gold">Proyecto</span>
          </h2>
          <p className="section-subtitle">
            Estamos listos para transformar tus ideas en soluciones digitales exitosas. 
            Contáctanos y comenzemos a crear algo extraordinario juntos.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <h3>¿Tienes una idea? ¡Hablemos!</h3>
              <p>
                Nuestro equipo de expertos está listo para discutir tu proyecto 
                y brindarte la mejor solución tecnológica.
              </p>
              
              <div className="contact-methods">
                {contactInfo.map((info, index) => (
                  <a 
                    key={index} 
                    href={info.link} 
                    className="contact-method"
                    target={info.link.startsWith('http') ? '_blank' : '_self'}
                    rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  >
                    <div className="method-icon">
                      <i className={info.icon}></i>
                    </div>
                    <div className="method-content">
                      <div className="method-title">{info.title}</div>
                      <div className="method-value">{info.value}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="response-time">
                <div className="response-badge">
                  <i className="fas fa-clock"></i>
                  <span>Respuesta en menos de 24h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nombre Completo *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Tu nombre completo"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="tu@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+57 300 123 4567"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Empresa</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Nombre de tu empresa"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Servicio de Interés *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="software-medida">Desarrollo de Software a Medida</option>
                    <option value="ecommerce">E-commerce & Tiendas Online</option>
                    <option value="app-movil">Aplicaciones Móviles</option>
                    <option value="consultoria">Consultoría Tecnológica</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensaje *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  placeholder="Cuéntanos sobre tu proyecto, objetivos y cualquier detalle relevante..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary submit-btn" 
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Enviando...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Enviar Mensaje
                  </>
                )}
              </button>

              {submitMessage && (
                <div className="submit-message">
                  <i className="fas fa-check-circle"></i>
                  {submitMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;