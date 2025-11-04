import React, { useState } from 'react';
import { productsData } from './../ProductsData';
import ProductCard from '../components/ProductCard';
import VIP from '../components/VIP';                 // ⬅️ add the VIP strip under the page
import './VIPPlusPage.css';

type VipTier = 'none' | 'vip' | 'vipPlus';
const VIP_LS_KEY = 'vipTiers';

const getTier = (pid: string): VipTier => {
  try {
    const map = JSON.parse(localStorage.getItem(VIP_LS_KEY) || '{}');
    return (map?.[pid] as VipTier) || 'none';
  } catch {
    return 'none';
  }
};

const VIPPlusPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // VIP+ only
  const vipPlusProducts = productsData.filter((p) => {
    const tier = getTier(p.id);
    return (p as any).isVIPPlus === true || tier === 'vipPlus';
  });

  const totalPages = Math.ceil(vipPlusProducts.length / itemsPerPage);
  const currentProducts = vipPlusProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const pages = (() => {
    const arr: (number | 'dots')[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) arr.push(i);
    } else if (currentPage <= 3) {
      arr.push(1, 2, 3, 4, 'dots', totalPages);
    } else if (currentPage >= totalPages - 2) {
      arr.push(1, 'dots', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      arr.push(1, 'dots', currentPage - 1, currentPage, currentPage + 1, 'dots', totalPages);
    }
    return arr;
  })();

  const go = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="vipwrapper">
    <div className="vipplus-page">
      <div className="vipplus-page-title-section">
        <h1>VIP+ განცხადებები</h1>
        <hr className="vipplus-page-hr" />
      </div>

      {/* VIP+ grid */}
      {vipPlusProducts.length === 0 ? (
        <p className="vipplus-empty-text">VIP+ პროდუქტები ვერ მოიძებნა</p>
      ) : (
        <div className="products-grid">
          {currentProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => go(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            &laquo;
          </button>

          {pages.map((pg, i) =>
            pg === 'dots' ? (
              <span key={`dots-${i}`} className="pagination-dots">...</span>
            ) : (
              <button
                key={pg}
                className={`pagination-btn ${currentPage === pg ? 'active' : ''}`}
                onClick={() => go(pg)}
              >
                {pg}
              </button>
            )
          )}

          <button
            className="pagination-btn"
            onClick={() => go(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            &raquo;
          </button>
        </div>
      )}

        </div>
              {/* ⬇️ VIP strip under VIP+ page */}
      <div className="vip-after-vipplus">
        <VIP />
      </div>
    </div>
  );
};

export default VIPPlusPage;
