import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { productsData } from './../ProductsData';
import ProductCard from '../components/ProductCard';
import './FilteredCategoryPage.css';

const FilteredCategoryPage: React.FC = () => {
  const { categoryName, subCategoryName, subSubCategoryName } = useParams<{
    categoryName?: string;
    subCategoryName?: string;
    subSubCategoryName?: string;
  }>();

  const filteredProducts = productsData.filter((product) => {
    if (subSubCategoryName) {
      return product.subSubCategory?.toLowerCase() === subSubCategoryName.toLowerCase();
    } else if (subCategoryName) {
      return product.subCategory?.toLowerCase() === subCategoryName.toLowerCase();
    } else if (categoryName) {
      return product.category?.toLowerCase() === categoryName.toLowerCase();
    }
    return false;
  });

  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const currentItems = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getCategoryPaginationPages = () => {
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

  const categoryPages = getCategoryPaginationPages();

  const handleCategoryPageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-container">
      <div className="home-title-section">
        <h1>კატეგორია: {categoryName}</h1>
        <hr className="home-hr" />
      </div>

      {filteredProducts.length === 0 ? (
        <p className="category-filter-empty">პროდუქტები ამ კატეგორიაში არ მოიძებნა</p>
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
            onClick={() => handleCategoryPageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            &laquo;
          </button>

          {categoryPages.map((page, index) =>
            page === 'dots' ? (
              <span key={`dots-${index}`} className="pagination-dots">...</span>
            ) : (
              <button
                key={page}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => handleCategoryPageChange(page)}
              >
                {page}
              </button>
            )
          )}

          <button
            className="pagination-btn"
            onClick={() => handleCategoryPageChange(Math.min(currentPage + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default FilteredCategoryPage;
