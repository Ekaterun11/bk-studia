import React from 'react';

function About() {
  return (
    <section>
      <div className="container">
        <h2 className="fade-up">МЫ — ПРОФЕССИОНАЛЫ СВОЕГО ДЕЛА!</h2>
        <div className="section-subhead fade-up">
          Поставщик учебного оборудования для ОАО «РЖД», Министерства просвещения, 
          Минобрнауки, Минобороны, Лукойла, Евраза, Детских железных дорог.
        </div>
        <div className="cards-grid">
          <div className="card fade-up">
            <div className="card-icon">
              <i className="fas fa-cubes"></i>
            </div>
            <h3>Собственное производство</h3>
            <p>Полный цикл: конструирование, производство под заказ с учетом ФГОС.</p>
          </div>
          <div className="card fade-up">
            <div className="card-icon">
              <i className="fas fa-vr-cardboard"></i>
            </div>
            <h3>Интерактивные тренажеры</h3>
            <p>Статические и динамические платформы, симуляторы для ж/д, нефтегаза, МЧС.</p>
          </div>
          <div className="card fade-up">
            <div className="card-icon">
              <i className="fas fa-truck-ramp-box"></i>
            </div>
            <h3>Доставка по всей РФ</h3>
            <p>От Калининграда до Сахалина. Оснащение кабинетов и полигонов под ключ.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;