import React from 'react';

function Footer() {
  return (
    <footer id="contacts-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>БК-студия</h4>
            <p>© 2025 ПКФ «БК-студия»</p>
            <p>Все права защищены</p>
          </div>
          <div className="footer-col">
            <h4>Контакты</h4>
            <p><i className="fas fa-phone"></i> 8 (800) 100-23-69</p>
            <p><i className="fas fa-phone-alt"></i> 8 (831) 464-97-80</p>
            <p>info@bk-s.pro</p>
            <p>Пн-Пт 8:00–17:00</p>
          </div>
          <div className="footer-col">
            <h4>Адрес</h4>
            <p>
              603057, г. Нижний Новгород,<br />
              пр. Гагарина, д. 50, корп. 15, оф. 205
            </p>
          </div>
          <div className="footer-col">
            <h4>Соцсети</h4>
            <div className="social-icons">
              <a href="https://vk.com/bk_studiya" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-vk"></i>
              </a>
              <a href="https://dzen.ru/id/654cafc711ee265e6c486cc4" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-telegram"></i>
              </a>
              <a href="https://www.youtube.com/channel/UCCGlK4RgQ5Sf6t4lM47yCBA" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="copyright">
          Копирование материалов запрещено. Обращаясь, вы даете согласие на обработку персональных данных.
        </div>
      </div>
    </footer>
  );
}

export default Footer;