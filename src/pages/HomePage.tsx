import React, { useRef } from 'react';
import { productsData } from './../ProductsData';
import './HomePage.css';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const itemsPerPage = 12;

const HomePage: React.FC = () => {
  const allNewestProducts = [...productsData].reverse().slice(0, 60);
  const totalPages = Math.ceil(allNewestProducts.length / itemsPerPage);

  const [searchParams, setSearchParams] = useSearchParams();
  const pageParam = searchParams.get("page");
  const currentPage = Math.max(1, parseInt(pageParam || "1", 10));

  const currentItems = allNewestProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const titleRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });

    setTimeout(() => {
      const offset = 100;
      const element = titleRef.current;
      if (element) {
        const y = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 0);
  };

  return (
    <div className="home-container">
      <div ref={titleRef} className="home-title-section">
        <h1>ბოლოს დამატებული</h1>
        <hr className="home-hr" />
      </div>

      <div className="products-grid">
        {currentItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn nav-btn"
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            disabled={currentPage === 1}
          >
            &laquo;
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}

          <button
            className="pagination-btn nav-btn"
            onClick={() =>
              handlePageChange(Math.min(currentPage + 1, totalPages))
            }
            disabled={currentPage === totalPages}
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;
