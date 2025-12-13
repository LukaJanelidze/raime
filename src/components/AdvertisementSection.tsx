import React from 'react';
import AdvertisementCarousel, {
  AdvertisementItem,
} from './AdvertisementCarousel';

const AdvertisementSection: React.FC = () => {
  const images: AdvertisementItem[] = [
    {
      src: '/images/advertisementImages/რეკლამა.png',
      href: '/stores/shop-1',
      title: 'მაღაზია 1',
      description: 'ეს არის განცხადება.',
    },
    {
      src: '/images/advertisementImages/რეკლამა.png',
      href: '/stores/shop-2',
      title: 'მაღაზია 2',
      description: 'ეს არის განცხადება',
    },
    {
      src: '/images/advertisementImages/რეკლამა.png',
      href: '/stores/shop-3',
      title: 'მაღაზია 3',
      description: 'ეს არის განცხადება',
    },
  ];

  return (
    <div className="carousel-container">
      <AdvertisementCarousel images={images} />
    </div>
  );
};

export default AdvertisementSection;
