import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

export const Cell = ({ data }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === data.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? data.images.length - 1 : prevIndex - 1
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000);

    return () => clearInterval(interval);
  }, [data.images.length]);

  return (
    <div className="cell-container">
      <article className="mini-post">
        <header>
          <h3>
            {data.title}
          </h3>
          <time className="published">
            {new Date(data.date).toLocaleDateString('es-ES', {
              month: 'long',
              year: 'numeric'
            })}
          </time>
          {data.intro && (
            <p className="intro-text">{data.intro}</p>
          )}
        </header>

        {/* Carrusel de imágenes */}
        <div className="carousel-container">
          <div className="carousel-wrapper">
            <button
              className="carousel-btn carousel-btn-prev"
              onClick={prevImage}
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            <a href={data.link} className="image-container">
              <img
                src={`${process.env.PUBLIC_URL}${data.images[currentImageIndex]}`}
                alt={`${data.title} - Imagen ${currentImageIndex + 1}`}
                className="carousel-image"
              />
            </a>

            <button
              className="carousel-btn carousel-btn-next"
              onClick={nextImage}
              aria-label="Siguiente imagen"
            >
              ›
            </button>
          </div>

          {/* Indicadores de puntos */}
          <div className="carousel-dots">
            {data.images.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentImageIndex ? 'active' : ''}`}
                onClick={() => goToImage(index)}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="description">
          <ul className="features-list">
            {data.desc.map((feature, index) => (
              <li key={`feature-${data.title}-${index}`} className="feature-item">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </article>

      <style jsx>{`
        .cell-container {
          max-width: 100%;
          margin: 0 auto;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        
        .mini-post {
          padding: 1rem;
        }
        
        .mini-post header h3 {
          margin: 0 0 0.5rem 0;
          font-size: 1.2rem;
        }
        
        .mini-post header h3 a {
          color: #333;
          text-decoration: none;
        }
        
        .mini-post header h3 a:hover {
          color: #007bff;
        }
        
        .published {
          color: #666;
          font-size: 0.9rem;
          font-style: italic;
        }
        
        .carousel-container {
          margin: 1rem 0;
          position: relative;
          min-height: 370px;
        }
        
        .carousel-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .image-container {
          flex: 1;
          display: block;
          position: relative;
          overflow: hidden;
          border-radius: 4px;
        }
        
        .carousel-image {
          width: 100%;
          height: 370px;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        
        .carousel-btn {
          position: absolute;
          top: 0;
          bottom: 0;
          background: transparent;
          color: white;
          width: 5%;
          font-size: 24px;
          cursor: pointer;
          z-index: 2;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          height: 370px;

          border: none;
          outline: none;
          box-shadow: none;
        }

        .carousel-btn,
        .carousel-btn:focus,
        .carousel-btn:focus-visible,
        .carousel-btn:active {
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
        }

        .carousel-btn::-moz-focus-inner {
          border: 0 !important;
          outline: 0 !important;
        }
                
        .carousel-btn:hover {
          background: rgba(255, 255, 255, 0.71);
          opacity: 1;
        }
        
        .carousel-wrapper:hover .carousel-btn {
          opacity: 0.7;
        }
        
        .carousel-wrapper:hover .carousel-btn:hover {
          opacity: 1;
        }
        
        .carousel-btn-prev {
          left: 0;
          justify-content: flex-start;
          padding-left: 20px;
          color: black;
        }
        
        .carousel-btn-next {
          right: 0;
          justify-content: flex-end;
          padding-right: 20px;
          color: black;
        }
        
        .carousel-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 10px;
        }
        
        .carousel-dot {
          width: 10px;
          height: 7px;
          border: none;
          background: #ccc;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        
        .carousel-dot.active {
          background: #010408ff;
        }
        
        .carousel-dot:hover {
          background: #666;
        }
        
        .carousel-dot.active:hover {
          background: #0057b309;
        }
        
        .description {
          margin-top: 1rem;
        }
        
        .features-list {
          margin: 0;
          padding-left: 20px;
          color: #666;
          line-height: 1.6;
        }
        
        .feature-item {
          margin-bottom: 8px;
          padding-left: 5px;
        }
        
        .feature-item:last-child {
          margin-bottom: 0;
        }

        .intro-text {
          color: #555;
        }
      `}</style>
    </div>
  );
};

Cell.propTypes = {
  data: PropTypes.shape({
    title: PropTypes.string.isRequired,
    link: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    date: PropTypes.string.isRequired,
    desc: PropTypes.arrayOf(PropTypes.string).isRequired,
    intro: PropTypes.string.isRequired,
  }).isRequired,
};