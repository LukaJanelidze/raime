import React, { useState, useEffect, useRef } from 'react';
import './AdvertisementCarousel.css';

export type AdvertisementItem = {
  src: string;
  href: string;
  title: string;
  description: string;
};

type AdvertisementCarouselProps = {
  images: AdvertisementItem[];
};

const AdvertisementCarousel: React.FC<AdvertisementCarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slideCount = images.length;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // refs for swipe
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const touchStartXRef = useRef<number>(0);
  const isTouchingRef = useRef<boolean>(false);

  if (!slideCount) return null;

  const startTimer = () => {
    if (!slideCount) return;
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount);
    }, 3000);
  };

  const resetTimer = () => {
    if (!slideCount) return;
    if (timerRef.current) clearInterval(timerRef.current);
    startTimer();
  };

  const goToSlide = (index: number) => {
    const safeIndex = (index + slideCount) % slideCount;
    setCurrentIndex(safeIndex);
    resetTimer();
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slideCount);
    resetTimer();
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount);
    resetTimer();
  };

  // start timer on mount / when slideCount changes
  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideCount]);

  // each slide visually takes full width; simple % offset
  const offsetPercent = -currentIndex * 100;

  // ===== TOUCH HANDLERS (SWIPE) =====
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!carouselRef.current || !innerRef.current) return;
    const touch = e.touches[0];
    touchStartXRef.current = touch.clientX;
    isTouchingRef.current = true;

    // pause autoplay while swiping
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isTouchingRef.current || !carouselRef.current || !innerRef.current) return;

    const touch = e.touches[0];
    const diffX = touch.clientX - touchStartXRef.current;
    const width = carouselRef.current.clientWidth || 1;

    const diffPercent = (diffX / width) * 100;
    const basePercent = -currentIndex * 100;

    // move track with finger
    innerRef.current.style.transform = `translateX(${basePercent + diffPercent}%)`;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isTouchingRef.current || !carouselRef.current || !innerRef.current) {
      isTouchingRef.current = false;
      resetTimer();
      return;
    }

    isTouchingRef.current = false;

    const touch = e.changedTouches[0];
    const diffX = touch.clientX - touchStartXRef.current;
    const width = carouselRef.current.clientWidth || 1;

    const threshold = width * 0.15; // ~15% of width for swipe
    const basePercent = -currentIndex * 100;

    if (Math.abs(diffX) > threshold) {
      if (diffX > 0) {
        // swipe right → previous
        prevSlide();
      } else {
        // swipe left → next
        nextSlide();
      }
    } else {
      // not enough swipe – snap back to current slide
      innerRef.current.style.transform = `translateX(${basePercent}%)`;
      resetTimer();
    }
  };

  return (
    <div className="carousel-outer">
      <div
        className="carousel"
        ref={carouselRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="carousel-inner"
          ref={innerRef}
          style={{ transform: `translateX(${offsetPercent}%)` }}
        >
          {images.map((image, index) => (
            <a
              key={index}
              href={image.href}
              target="_blank"
              rel="noopener noreferrer"
              className="carousel-slide"
            >
              <div className="carousel-slide-image">
                <img src={image.src} alt={image.title} />
              </div>

              <div className="carousel-slide-text">
                <h3 className="carousel-slide-title">{image.title}</h3>
                <p className="carousel-slide-description">
                  {image.description}
                </p>
              </div>
            </a>
          ))}
        </div>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-left"
          onClick={prevSlide}
        >
          <span className="arrow-left">&lt;</span>
        </button>

        <button
          type="button"
          className="carousel-arrow carousel-arrow-right"
          onClick={nextSlide}
        >
          <span className="arrow-right">&gt;</span>
        </button>
      </div>

      {/* dots UNDER the content */}
      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            className={`carousel-dot ${currentIndex === index ? 'active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AdvertisementCarousel;
