import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { storesData } from './../StoresData';
import { productsData } from './../ProductsData';
import ProductCard from '../components/ProductCard';
import './StorePage.css';

const StorePage: React.FC = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const store = storesData.find((store) => store.id === storeId);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  if (!store) return <p>მაღაზია ვერ მოიძებნა</p>;

  const filteredProducts = productsData.filter((p) => p.storeId === storeId);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStorePaginationPages = () => {
    const pages: (number | 'dots')[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 'dots', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, 'dots', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, 'dots', currentPage - 1, currentPage, currentPage + 1, 'dots', totalPages);
      }
    }

    return pages;
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="store-page">
      {/* Banner + Info */}
      <div className="store-header-box">
        <div className="store-banner">
          <img src={store.image} alt={store.title} className="store-banner-image" />
        </div>

        <div className="store-details">
          <h2>{store.title}</h2>
          <p>{store.description}</p>
        </div>
      </div>

      {/* Products */}
      {filteredProducts.length === 0 ? (
        <p>პროდუქტები ვერ მოიძებნა</p>
      ) : (
        <div className="products-grid">
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            &laquo;
          </button>

          {getStorePaginationPages().map((page, index) =>
            page === 'dots' ? (
              <span key={`dots-${index}`} className="pagination-dots">...</span>
            ) : (
              <button
                key={page}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => handlePageChange(page)}
              >
                {page}
              </button>
            )
          )}

          <button
            className="pagination-btn"
            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default StorePage;
