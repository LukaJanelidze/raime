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

/**
 * Decide if a product should be treated as an *active* VIP item.
 * - Respects vipExpiryDate (if present)
 * - Works for both data-based isVIP and localStorage vip tier
 */
const isVipActive = (product: (typeof productsData)[number]): boolean => {
  const now = new Date();

  const expiry = (product as any).vipExpiryDate
    ? new Date((product as any).vipExpiryDate)
    : null;

  // If there is an expiry date and it's in the past or equal → NOT active
  if (expiry && expiry <= now) {
    return false;
  }

  const tier = getTier(product.id);

  // If user has VIP tier in localStorage and product is not expired → active
  if (tier === 'vip') {
    return true;
  }

  // If product is flagged isVIP in data and not expired → active
  if ((product as any).isVIP) {
    return true;
  }

  return false;
};

const VIP: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Only *active* VIP products (with valid date / tier)
  const vipProducts = productsData.filter(isVipActive);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // SMART SCROLL (same as VIP+)
    const wheelToX = (e: WheelEvent) => {
      const el = wrapper;

      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth;

      // If at the beginning & scrolling UP → let page scroll
      if (atStart && e.deltaY < 0) {
        return;
      }

      // If at the end & scrolling DOWN → let page scroll
      if (atEnd && e.deltaY > 0) {
        return;
      }

      // Strong vertical scroll → horizontal inside VIP
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };

    wrapper.addEventListener('wheel', wheelToX, { passive: false });

    return () => {
      wrapper.removeEventListener('wheel', wheelToX);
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
            <Link to="/vip-page" className="vip-see-all">
              ყველას ნახვა
            </Link>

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
            <Link
              to={{ pathname: '/upload', search: '?vip=1' }}
              className="vip-item-link"
            >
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
