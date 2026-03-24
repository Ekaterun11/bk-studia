import React from 'react';

function Header() {
  return (
    <nav className="navbar">
      <div className="container nav-flex">
        <div className="logo">
          <img src="/img/logo.jpeg" alt="БК-студия" className="logo-img" />
        </div>
        <div className="mobile-menu-trigger" id="menuToggle">
          <i className="fas fa-bars"></i>
        </div>
      </div>
    </nav>
  );
}

export default Header;