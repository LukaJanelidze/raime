import React, { useEffect, useState } from 'react';
import { Product, productsData } from './../ProductsData';
import ProductCard from '../components/ProductCard';
import './FavoritesPage.css'; // or reuse FilteredCategoryPage.css if you want

const FavoritesPage: React.FC = () => {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const favoriteIds = JSON.parse(localStorage.getItem('favorites') || '[]') as string[];
    const favoriteProducts = productsData.filter(product => favoriteIds.includes(product.id));
    setFavorites(favoriteProducts);
  }, []);

  const totalPages = Math.ceil(favorites.length / itemsPerPage);

  const currentItems = favorites.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getFavoritePaginationPages = () => {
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

  const paginationPages = getFavoritePaginationPages();

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="favorites-page">
      <div className='home-title-section'>
      <h1>ფავორიტები</h1>
      <hr className='home-hr'/>
      </div>
      {favorites.length === 0 ? (
        <p className="no-favorites">ფავორიტები ცარიელია</p>
      ) : (
        <>
          <div className="products-grid">
            {currentItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
                disabled={currentPage === 1}
              >
                &laquo;
              </button>

              {paginationPages.map((page, index) =>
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
        </>
      )}
    </div>
  );
};

export default FavoritesPage;
