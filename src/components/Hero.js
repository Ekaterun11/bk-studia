import React from 'react';
import block2Image from '../assets/block2.png';

function Hero() {
  return (
    <section 
      className="hero" 
      id="about"
      style={{
        backgroundImage: `url(${block2Image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container hero-grid">
        <div className="hero-text fade-up">
          <h1>
            Оборудование для{' '}
            <span style={{ color: '#2563eb' }}>образования будущего</span>
          </h1>
          <p>
            Разработка и производство интерактивных тренажеров, стендов и полигонов. 
            25 лет опыта, 2000+ проектов для РЖД, Лукойла, Министерств РФ.
          </p>
          <div className="hero-stats">
            <div>
              <span className="stat-number">25+</span>
              <br />
              лет на рынке
            </div>
            <div>
              <span className="stat-number">63+</span>
              <br />
              учебных кабинета
            </div>
            <div>
              <span className="stat-number">4000+</span>
              <br />
              единиц оборудования
            </div>
          </div>
          <div style={{ marginTop: '28px' }}>
            <a href="#form-section" className="btn btn-primary">
              Заказать проект <i className="fas fa-arrow-right"></i>
            </a>
            <a href="#slider-projects" className="btn btn-outline" style={{ marginLeft: '16px' }}>
              Наши работы
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;