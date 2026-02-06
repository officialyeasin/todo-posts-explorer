import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer dark-theme">
      <div className="footer-content">
        <div className="footer-logo">
          <span className="logo-text">Explorer</span>
          <p className="tagline">Explore • Learn • Build</p>
        </div>

        <div className="footer-info">
          <p className="copyright">
            © {currentYear} All rights reserved to <strong>Yeasin</strong>.
          </p>

          <div className="footer-links">
            <a href="https://github.com/officialyeasin" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom-gradient"></div>
    </footer>
  );
};

export default Footer;
