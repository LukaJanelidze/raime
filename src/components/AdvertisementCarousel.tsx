import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import './AdvertisementCarousel.css';

type AdvertisementCarouselProps = {
  images: { src: string; href: string }[];
};

const AdvertisementCarousel: React.FC<AdvertisementCarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselInnerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    resetTimer();
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    resetTimer();
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    resetTimer();
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    startTimer();
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 3000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (carouselInnerRef.current && carouselRef.current) {
      carouselInnerRef.current.style.transform = `translateX(-${currentIndex * carouselRef.current.clientWidth}px)`;
    }
  }, [currentIndex]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    setStartX(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current || !carouselInnerRef.current) return;
    const diffX = e.clientX - startX;
    const newTransform = -currentIndex * carouselRef.current.clientWidth + diffX;
    carouselInnerRef.current.style.transform = `translateX(${newTransform}px)`;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current || !carouselInnerRef.current) return;
    setIsDragging(false);
    const diffX = e.clientX - startX;

    if (Math.abs(diffX) > 50) {
      diffX > 0 ? prevSlide() : nextSlide();
    } else {
      carouselInnerRef.current.style.transform = `translateX(-${currentIndex * carouselRef.current.clientWidth}px)`;
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!carouselRef.current) return;
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !carouselRef.current || !carouselInnerRef.current) return;
    const diffX = e.touches[0].clientX - startX;
    const newTransform = -currentIndex * carouselRef.current.clientWidth + diffX;
    carouselInnerRef.current.style.transform = `translateX(${newTransform}px)`;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isDragging || !carouselRef.current || !carouselInnerRef.current) return;
    setIsDragging(false);
    const diffX = e.changedTouches[0].clientX - startX;

    if (Math.abs(diffX) > 50) {
      diffX > 0 ? prevSlide() : nextSlide();
    } else {
      carouselInnerRef.current.style.transform = `translateX(-${currentIndex * carouselRef.current.clientWidth}px)`;
    }
  };

  return (
    <div
      className="carousel"
      ref={carouselRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp} // prevent stuck dragging
    >
      <div
        className="carousel-inner"
        ref={carouselInnerRef}
        style={{
          display: 'flex',
          width: `${images.length * 100}%`,
        }}
      >
        {images.map((image, index) => (
          <a
            key={index}
            href={image.href}
            target="_blank"
            rel="noopener noreferrer"
            className="carousel-slide"
            style={{ backgroundImage: `url(${image.src})` }}
          />
        ))}
      </div>

      <button onClick={prevSlide} className="carousel-arrow carousel-arrow-left">
        <span className="arrow-left">&lt;</span>
      </button>
      <button onClick={nextSlide} className="carousel-arrow carousel-arrow-right">
        <span className="arrow-right">&gt;</span>
      </button>

      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`carousel-dot ${currentIndex === index ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AdvertisementCarousel;
