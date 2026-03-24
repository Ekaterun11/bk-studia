import React, { useState, useEffect, useRef } from 'react';

const slidesData = [
  { img: '/img/slide1.png', title: 'Железная дорога', desc: 'Тренажер машиниста "Кран" (Сокол-80.01М)' },
  { img: '/img/slide2.png', title: 'Топливно-энергетический комплекс', desc: 'Лабораторный стенд "Солнечная энергетика ЛСЭ-1"' },
  { img: '/img/slide3.png', title: 'Типовой комплект учебного оборудования', desc: '"Системы электроснабжения промышленных предприятий"' },
  { img: '/img/slide4.png', title: 'Военное дело', desc: 'Тренажер с технологией виртуальная реальность "Прыжок-3"' },
  { img: '/img/slide5.png', title: 'Профессионалитет', desc: 'Комплект учебного оборудования "Системы электроснабжения промышленных предприятий"' },
  { img: '/img/slide6.png', title: 'Школы', desc: 'Лабораторный стенд "Механика-1"' },
];

function ProjectsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const trackRef = useRef(null);

  // Определяем сколько слайдов показывать в зависимости от ширины экрана
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth <= 768) setSlidesToShow(1);
      else if (window.innerWidth <= 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };
    
    updateSlidesToShow();
    window.addEventListener('resize', updateSlidesToShow);
    return () => window.removeEventListener('resize', updateSlidesToShow);
  }, []);

  // Обновляем позицию слайдера
  useEffect(() => {
    if (trackRef.current) {
      const slideElements = trackRef.current.children;
      if (slideElements[0]) {
        const slideWidth = slideElements[0].offsetWidth;
        const gap = 24;
        const offset = currentIndex * (slideWidth + gap);
        trackRef.current.style.transform = `translateX(-${offset}px)`;
      }
    }
  }, [currentIndex, slidesToShow]);

  const goToSlide = (index) => {
    const maxIndex = slidesData.length - slidesToShow;
    if (index < 0) {
      setCurrentIndex(maxIndex);
    } else if (index > maxIndex) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(index);
    }
  };

  const nextSlide = () => goToSlide(currentIndex + 1);
  const prevSlide = () => goToSlide(currentIndex - 1);

  return (
    <div className="container" id="slider-projects">
      <div className="slider-section fade-up" style={{ background: 'transparent', padding: '0 0 20px' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Наши проекты</h2>
        <div className="section-subhead">Более 2000 реализованных объектов — листайте кейсы</div>
        <div className="slider-container">
          <div className="slider-track" ref={trackRef} style={{ display: 'flex', transition: 'transform 0.4s ease', gap: '24px' }}>
            {slidesData.map((slide, idx) => (
              <div key={idx} className="slide" style={{ flex: `0 0 calc(${100 / slidesToShow}% - 16px)` }}>
                <img className="slide-img" src={slide.img} alt={slide.title} />
                <h3>{slide.title}</h3>
                <p>{slide.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="slider-buttons">
          <button className="slider-btn" onClick={prevSlide}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <button className="slider-btn" onClick={nextSlide}>
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectsSlider;