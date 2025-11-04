import React, { useState, useEffect } from 'react';
import { Product } from './../ProductsData';
import './ProductCard.css';
import { Link } from 'react-router-dom';

type VipTier = 'none' | 'vip' | 'vipPlus';
const VIP_LS_KEY = 'vipTiers';

const loadVipTier = (pid: string): VipTier => {
  const map = JSON.parse(localStorage.getItem(VIP_LS_KEY) || '{}');
  return map[pid] || 'none';
};

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imageIndex, setImageIndex] = useState(0);
  const [prevImageIndex, setPrevImageIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  // NEW: vip tier for this product
  const [vipTier, setVipTier] = useState<VipTier>('none');

  useEffect(() => {
    setVipTier(loadVipTier(product.id));
  }, [product.id]);

  const handleSlide = (newIndex: number, dir: 'left' | 'right') => {
    setPrevImageIndex(imageIndex);
    setImageIndex(newIndex);
    setDirection(dir);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    const newIndex = (imageIndex - 1 + product.images.length) % product.images.length;
    handleSlide(newIndex, 'left');
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    const newIndex = (imageIndex + 1) % product.images.length;
    handleSlide(newIndex, 'right');
  };

  return (
    <Link to={`/product/${product.id}`} className="product-link-wrapper">
      <div className="product-card">
        <div className={`product-image-wrapper ${vipTier === 'vipPlus' ? 'vip-plus-ring' : ''}`}>
          {/* like-a-new badge (top-left) */}
          {product.likeANew && <div className="badge-like-new">ახალივით</div>}

          {/* NEW: VIP / VIP+ badge (top-right) */}
          {vipTier !== 'none' && (
            <div className={`badge-vip ${vipTier === 'vipPlus' ? 'plus' : ''}`}>
              {vipTier === 'vipPlus' ? 'VIP+' : 'VIP'}
            </div>
          )}

          {prevImageIndex !== null && (
            <img
              key={`prev-${prevImageIndex}`}
              src={product.images[prevImageIndex]}
              alt=""
              className={`product-main-img slide-out-${direction}`}
            />
          )}
          <img
            key={`current-${imageIndex}`}
            src={product.images[imageIndex]}
            alt={product.name}
            className={`product-main-img slide-in-${direction}`}
          />

          {product.images.length > 1 && (
            <>
              <button className="image-nav left" onClick={handlePrev}>
                <span className="arrow-symbol">&laquo;</span>
              </button>
              <button className="image-nav right" onClick={handleNext}>
                <span className="arrow-symbol">&raquo;</span>
              </button>
            </>
          )}
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">{product.price} ₾</p>
          <p className="product-location">{product.location}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
