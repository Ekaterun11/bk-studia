import React from 'react';

function Advantages() {
  return (
    <div className="container" id="advantages">
      <div className="advantages fade-up">
        <h3 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '24px' }}>
          Ключевые преимущества
        </h3>
        <div className="advantages-grid">
          <div className="adv-item">
            <i className="fas fa-flag-checkered"></i> Отечественный производитель
          </div>
          <div className="adv-item">
            <i className="fas fa-truck"></i> Доставка в любую точку РФ
          </div>
          <div className="adv-item">
            <i className="fas fa-microscope"></i> Научный <br /> подход
          </div>
          <div className="adv-item">
            <i className="fas fa-industry"></i> Полный цикл производства
          </div>
          <div className="adv-item">
            <i className="fas fa-book-open"></i> Соответствие ФГОС
          </div>
        </div>
        <div style={{ marginTop: '32px', background: '#e6f0ff', borderRadius: '32px', padding: '20px', textAlign: 'center' }}>
          <p>
            <strong>2025 — оборудование для «Профессионалы», «Профессионалитет» и демо-экзаменов.</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Advantages;