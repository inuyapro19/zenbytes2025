import React, { useState, useEffect } from 'react';
import './WhatsAppButton.css';

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  phoneNumber = '56912345678',
  message = '¡Hola! Me interesa conocer más sobre sus servicios de desarrollo de software.'
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    const animationTimer = setInterval(() => {
      setIsAnimated(true);
      setTimeout(() => setIsAnimated(false), 1000);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearInterval(animationTimer);
    };
  }, []);

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (!isVisible) return null;

  return (
    <>
      <div 
        className={`whatsapp-button ${isAnimated ? 'animated' : ''}`}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="Contactar por WhatsApp"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            handleClick();
          }
        }}
      >
        <div className="whatsapp-icon">
          <i className="fab fa-whatsapp"></i>
        </div>
        <div className="whatsapp-pulse"></div>
        <div className="whatsapp-pulse pulse-2"></div>
      </div>

      <div className="whatsapp-tooltip">
        <div className="tooltip-content">
          <div className="tooltip-header">
            <i className="fab fa-whatsapp"></i>
            <span>¡Hablemos!</span>
          </div>
          <div className="tooltip-text">
            ¿Tienes una pregunta? Estamos aquí para ayudarte.
          </div>
        </div>
        <div className="tooltip-arrow"></div>
      </div>
    </>
  );
};

export default WhatsAppButton;