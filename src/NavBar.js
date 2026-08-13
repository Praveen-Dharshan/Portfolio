import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Recent Work', href: '#recent-work' },
  ];

  return (
    <nav className={`navbar navbar-expand-lg fixed-top transition ${scrolled ? 'navbar-dark bg-dark shadow' : 'navbar-dark bg-transparent'}`} style={{ transition: 'all 0.3s ease' }}>
      <div className="container">
        <a className="navbar-brand fw-bold fs-3" href="#home">
          Portfolio<span className="text-primary">.</span>
        </a>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center mb-2 mb-lg-0 gap-3">
            {navLinks.map((link, index) => (
              <li key={index} className="nav-item">
                <a href={link.href} className="nav-link fs-6 fw-medium text-white-50 current-link">
                  {link.name}
                </a>
              </li>
            ))}
            <li className="nav-item mt-3 mt-lg-0 ms-lg-3">
              <a href="#get-in-touch" className="btn btn-primary rounded-pill px-4 py-2 fw-semibold shadow-sm">
                Get in Touch
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
