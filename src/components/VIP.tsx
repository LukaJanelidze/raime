import React, { useEffect, useRef } from 'react';
import { productsData } from './../ProductsData';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './VIP.css';

type VipTier = 'none' | 'vip' | 'vipPlus';
const VIP_LS_KEY = 'vipTiers';
const CARD_WIDTH = 260; // keep in sync with .vip-card-slot width

const getTier = (pid: string): VipTier => {
  try {
    const map = JSON.parse(localStorage.getItem(VIP_LS_KEY) || '{}');
    return (map?.[pid] as VipTier) || 'none';
  } catch {
    return 'none';
  }
};

const VIP: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Only VIP products (from data or localStorage)
  const vipProducts = productsData.filter(
    (p) => (p as any).isVIP || getTier(p.id) === 'vip'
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
    <div className="vip-container">
      <div className="vip-title-section">
        <div className="vip-title-row">
          <h1>VIP</h1>

          <div className="vip-link-and-arrows">
            {/* ✅ Route link, not file path */}
            <Link to="/vip-page" className="vip-see-all">
              ყველას ნახვა
            </Link>

            {/* Desktop arrows: visible via CSS, hidden on mobile */}
            {vipProducts.length > 0 && (
              <div className="vip-title-arrows">
                <button
                  className="vip-arrow-btn"
                  aria-label="Scroll left"
                  onClick={() => scrollByCards(-1)}
                >
                  <span className="vip-arrow-btn-span">&laquo;</span>
                </button>
                <button
                  className="vip-arrow-btn"
                  aria-label="Scroll right"
                  onClick={() => scrollByCards(1)}
                >
                  <span className="vip-arrow-btn-span">&raquo;</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <hr className="vip-hr" />
      </div>

      <div className="vip-scroll-wrapper">
        <div className="vip-wrapper" ref={wrapperRef}>
          {vipProducts.length === 0 ? (
            <Link to={{ pathname: '/upload', search: '?vip=1' }} className="vip-item-link">
              <div className="vip-item vip-empty">
                <span className="vip-empty-title">განათავსე VIP განცხადება</span>
              </div>
            </Link>
          ) : (
            vipProducts.map((product) => (
              <div className="vip-card-slot" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default VIP;
