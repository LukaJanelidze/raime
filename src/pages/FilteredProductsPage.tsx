import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { productsData } from './../ProductsData';
import ProductCard from '../components/ProductCard';
import './FilteredProductsPage.css';

const itemsPerPage = 12;

const FilteredProductsPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const query = searchParams.get('query')?.toLowerCase() ?? '';
  const city = searchParams.get('city')?.toLowerCase() ?? '';
  const item = searchParams.get('item')?.toLowerCase() ?? '';
  const minPrice = parseFloat(searchParams.get('minPrice') ?? '0');
  const maxPrice = parseFloat(searchParams.get('maxPrice') ?? 'Infinity');

  const filtered = productsData.filter((product) => {
    const matchesQuery = product.name.toLowerCase().includes(query);
    const matchesCity = city ? product.location.toLowerCase() === city : true;
    const matchesItem = item ? product.name.toLowerCase().includes(item) : true;
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    return matchesQuery && matchesCity && matchesItem && matchesPrice;
  });

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const currentItems = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getPaginationPages = () => {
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

  const pages = getPaginationPages();

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      <div className='home-title-section'>
      <h1>
        {query ? 'ძიების შედეგები' : 'ძიების შედეგები'}
      </h1>
      <hr className='home-hr'/>
      </div>

      {filtered.length === 0 ? (
        <p>პროდუქტები არ მოიძებნა</p>
      ) : (
        <div className="products-grid">
          {currentItems.map((product) => (
            <ProductCard key={product.id} product={product} />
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

          {pages.map((page, index) =>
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

export default FilteredProductsPage;
