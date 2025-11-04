import React from 'react';
import AdvertisementCarousel from './AdvertisementCarousel';

const AdvertisementSection: React.FC = () => {
  const images = [
    { src: '/images/advertisementImages/რეკლამა.png', href: 'https://example.com/page1' },
    { src: '/images/advertisementImages/რეკლამა.png', href: 'https://example.com/page2' },
    { src: '/images/advertisementImages/რეკლამა.png', href: 'https://example.com/page3' },
  ];

  return (
    <div className="carousel-container">
      <AdvertisementCarousel images={images} />
    </div>
  );
};

export default AdvertisementSection;
