import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: 'fab fa-linkedin-in',
      href: 'https://linkedin.com/company/zenbytes',
      label: 'LinkedIn'
    },
    {
      icon: 'fab fa-twitter',
      href: 'https://twitter.com/zenbytes',
      label: 'Twitter'
    },
    {
      icon: 'fab fa-instagram',
      href: 'https://instagram.com/zenbytes',
      label: 'Instagram'
    },
    {
      icon: 'fab fa-github',
      href: 'https://github.com/zenbytes',
      label: 'GitHub'
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-name">ZenBytes</span>
          </div>

          <div className="footer-social">
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            <p>&copy; {currentYear} ZenBytes</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;