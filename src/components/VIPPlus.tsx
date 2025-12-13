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

/**
 * Decide if a product should be treated as an *active* VIP+ item.
 * - Respects vipPlusExpiryDate
 * - Works for both data-based isVIPPlus and localStorage vipPlus tier
 */
const isVipPlusActive = (product: (typeof productsData)[number]): boolean => {
  const now = new Date();

  const expiry = product.vipPlusExpiryDate
    ? new Date(product.vipPlusExpiryDate)
    : null;

  // If there is an expiry date and it's in the past or equal → NOT active
  if (expiry && expiry <= now) {
    return false;
  }

  const tier = getTier(product.id);

  // If user has VIP+ tier in localStorage, and it's not expired → active
  if (tier === 'vipPlus') {
    return true;
  }

  // If product is flagged isVIPPlus in data and not expired → active
  if (product.isVIPPlus) {
    return true;
  }

  return false;
};

const VIPPlus: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Only *active* VIP+ products (with valid date / tier)
  const vipPlusProducts = productsData.filter(isVipPlusActive);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Map vertical wheel to horizontal scroll,
    // BUT don't steal scroll when at the edges
    const wheelToX = (e: WheelEvent) => {
      const el = wrapper;

      const atStart = el.scrollLeft <= 0;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth;

      // If we're at the beginning & scrolling UP → let page scroll
      if (atStart && e.deltaY < 0) {
        return;
      }

      // If we're at the end & scrolling DOWN → let page scroll
      if (atEnd && e.deltaY > 0) {
        return;
      }

      // If vertical scroll is dominant, scroll horizontally here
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
                  <span className="vipplus-arrow-btn-span">&laquo;</span>
                </button>
                <button
                  className="vipplus-arrow-btn"
                  aria-label="Scroll right"
                  onClick={() => scrollByCards(1)}
                >
                  <span className="vipplus-arrow-btn-span">&raquo;</span>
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
            <Link
              to={{ pathname: '/upload', search: '?vipPlus=1' }}
              className="vipplus-item-link"
            >
              <div className="vipplus-item vipplus-empty">
                <span className="vipplus-empty-title">
                  განათავსე VIP+ განცხადება
                </span>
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
