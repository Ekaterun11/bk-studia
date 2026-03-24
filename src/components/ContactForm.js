import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    comment: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Здесь будет логика отправки формы
    console.log('Form submitted:', formData);
    setMessage('Спасибо! Мы свяжемся с вами в ближайшее время.');
    setFormData({ name: '', phone: '', email: '', comment: '' });
    
    // Очистить сообщение через 5 секунд
    setTimeout(() => setMessage(''), 5000);
  };

  return (
    <div className="container" id="form-section">
      <div className="form-section fade-up">
        <div className="form-grid">
          <div className="form-info">
            <h3 style={{ fontSize: '2rem' }}>Запросить индивидуальный проект</h3>
            <p style={{ margin: '16px 0' }}>
              Ответим в течение 1 минуты! Разработаем оборудование под ваши задачи: от стенда до тренажерного комплекса.
            </p>
            <p><i className="fas fa-phone-alt"></i> 8 (800) 100-23-69 (бесплатно)</p>
            <p><i className="fas fa-envelope"></i> info@bk-s.pro</p>
            <p><i className="fas fa-map-pin"></i> Нижний Новгород, пр. Гагарина, 50, корп.15</p>
          </div>
          <div className="form-fields">
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <input 
                  type="text" 
                  id="name" 
                  placeholder="Ваше имя *" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group">
                <input 
                  type="tel" 
                  id="phone" 
                  placeholder="Телефон *" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group">
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Email" 
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="input-group">
                <textarea 
                  rows="3" 
                  id="comment" 
                  placeholder="Опишите, что хотите получить"
                  value={formData.comment}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-submit">
                <i className="fas fa-paper-plane"></i> Отправить заявку
              </button>
              <p style={{ fontSize: '0.7rem', marginTop: '12px' }}>
                Нажимая на кнопку, вы соглашаетесь на обработку данных.
              </p>
            </form>
            {message && <div style={{ marginTop: '14px', color: 'green' }}>{message}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;