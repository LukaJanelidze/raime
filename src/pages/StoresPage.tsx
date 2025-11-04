
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { storesData } from './../StoresData';
import './StoresPage.css';

const StoresPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 12;
  const totalPages = Math.ceil(storesData.length / itemsPerPage);

  const currentStores = storesData.slice(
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

  const storePages = getStorePaginationPages();

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="stores-page">
      <h2>მაღაზიები</h2>

      {storesData.length === 0 ? (
        <p>მაღაზიები ვერ მოიძებნა</p>
      ) : (
        <div className="stores-page-grid">
          {currentStores.map((store) => (
            <Link to={`/store/${store.id}`} key={store.id} className="stores-card-link">
              <div className="stores-page-card">
                <img src={store.image} alt={store.title} className="stores-page-image" />
                <h3 className="stores-page-name">{store.title}</h3>
                <p className="stores-page-location">{store.location}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            &laquo;
          </button>

          {storePages.map((page, index) =>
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

export default StoresPage;
