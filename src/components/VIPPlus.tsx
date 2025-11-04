import React, { useEffect, useRef } from 'react';
import { productsData } from './../ProductsData';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './VIPPlus.css';

type VipTier = 'none' | 'vip' | 'vipPlus';
const VIP_LS_KEY = 'vipTiers';
const CARD_WIDTH = 260; // keep in sync with .vipplus-card-slot width

const getTier = (pid: string): VipTier => {
  try {
    const map = JSON.parse(localStorage.getItem(VIP_LS_KEY) || '{}');
    return (map?.[pid] as VipTier) || 'none';
  } catch {
    return 'none';
  }
};

const VIPPlus: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Only VIP+ products (from data or localStorage)
  const vipPlusProducts = productsData.filter(
    (p) => p.isVIPPlus || getTier(p.id) === 'vipPlus'
  );

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Map vertical wheel to horizontal scroll (desktop comfort)
    const wheelToX = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        wrapper.scrollLeft += e.deltaY;
      }
    };
    wrapper.addEventListener('wheel', wheelToX, { passive: false });

    return () => {
      wrapper.removeEventListener('wheel', wheelToX as any);
    };
  }, []);

  // Arrow helpers (desktop)
  const scrollByCards = (cards: number) => {
    wrapperRef.current?.scrollBy({
      left: cards * CARD_WIDTH,
      behavior: 'smooth',
    });
  };

  return (
    <div className="vipplus-container">
      <div className="vipplus-title-section">
        <div className="vipplus-title-row">
          <h1>VIP+</h1>

          <div className="vipplus-link-and-arrows">
            <Link
              to={{ pathname: '/vip-plus-page', search: '?vipPlus=1' }}
              className="vipplus-see-all"
            >
              ყველას ნახვა
            </Link>

            {/* Desktop arrows: visible via CSS, hidden on mobile */}
            {vipPlusProducts.length > 0 && (
              <div className="vipplus-title-arrows">
                <button
                  className="vipplus-arrow-btn"
                  aria-label="Scroll left"
                  onClick={() => scrollByCards(-1)}
                >
                  <span className='vipplus-arrow-btn-span'>&laquo;</span>
                </button>
                <button
                  className="vipplus-arrow-btn"
                  aria-label="Scroll right"
                  onClick={() => scrollByCards(1)}
                >
                  <span className='vipplus-arrow-btn-span'>&raquo;</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <hr className="vipplus-hr" />
      </div>

      <div className="vipplus-scroll-wrapper">
        <div className="vipplus-wrapper" ref={wrapperRef}>
          {vipPlusProducts.length === 0 ? (
            <Link to={{ pathname: '/upload', search: '?vipPlus=1' }} className="vipplus-item-link">
              <div className="vipplus-item vipplus-empty">
                <span className="vipplus-empty-title">განათავსე VIP+ განცხადება</span>
              </div>
            </Link>
          ) : (
            vipPlusProducts.map((product) => (
              <div className="vipplus-card-slot" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default VIPPlus;
