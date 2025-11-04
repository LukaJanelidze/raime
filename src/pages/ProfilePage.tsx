import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productsData } from '../ProductsData';
import { storesData } from '../StoresData';
import ProductCard from '../components/ProductCard';
import './ProfilePage.css';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const userId = '1';

  const [viewMode, setViewMode] = useState<'regular' | 'store'>('regular');
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [storePage, setStorePage] = useState(1);

  const userProducts = productsData.filter(
    product => product.userId === userId && !product.storeId
  );

  const userStores = storesData.filter(store => store.ownerId === userId);

  const userStoreProducts = productsData.filter(
    product => product.userId === userId && product.storeId
  );

  const currentItems = (
    viewMode === 'regular'
      ? userProducts
      : userStoreProducts.filter(p => p.storeId === selectedStoreId)
  ).slice((currentPage - 1) * 12, currentPage * 12);

  const paginatedStores = userStores.slice(
    (storePage - 1) * 12,
    storePage * 12
  );

  const totalPages = Math.ceil(
    (viewMode === 'regular'
      ? userProducts.length
      : userStoreProducts.filter(p => p.storeId === selectedStoreId).length
    ) / 12
  );

  const totalStorePages = Math.ceil(userStores.length / 12);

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

  const getStorePaginationPages = () => {
    const pages: (number | 'dots')[] = [];
    if (totalStorePages <= 5) {
      for (let i = 1; i <= totalStorePages; i++) pages.push(i);
    } else {
      if (storePage <= 3) {
        pages.push(1, 2, 3, 4, 'dots', totalStorePages);
      } else if (storePage >= totalStorePages - 2) {
        pages.push(1, 'dots', totalStorePages - 3, totalStorePages - 2, totalStorePages - 1, totalStorePages);
      } else {
        pages.push(1, 'dots', storePage - 1, storePage, storePage + 1, 'dots', totalStorePages);
      }
    }
    return pages;
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="profile-page-container">

      <div className="profile-create-store-box">
        <button onClick={() => navigate('/create-store')} className="create-store-button">
          შექმენი მაღაზია
        </button>
      </div>

      <div className="profile-upload-buttons-box">
        <button onClick={() => navigate('/upload')} className="profile-upload-button">
          განათავსე პროდუქტი
        </button>
        <button onClick={() => navigate('/upload/choose-store')} className="profile-upload-button">
          განათავსე პროდუქტი მაღაზიაში
        </button>
      </div>

      <div className="profile-view-toggle-box">
        <button
          className={`profile-tab-button ${viewMode === 'regular' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('regular');
            setSelectedStoreId(null);
            setCurrentPage(1);
            setStorePage(1);
          }}
        >
          ჩემი განთავსებული პროდუქტები
        </button>
        <button
          className={`profile-tab-button ${viewMode === 'store' ? 'active' : ''}`}
          onClick={() => {
            setViewMode('store');
            setSelectedStoreId(null);
            setCurrentPage(1);
            setStorePage(1);
          }}
        >
          ჩემს მაღაზიაში განთავსებული პროდუქტები
        </button>
      </div>

      {viewMode === 'store' && !selectedStoreId && (
        <div className="profile-store-view">
          {userStores.length === 0 ? (
            <p>თქვენ არ გაქვთ მაღაზიები</p>
          ) : (
            <>
              <div className="profile-store-grid">
                {paginatedStores.map((store) => (
                  <div
                    key={store.id}
                    className="profile-store-card"
                    onClick={() => {
                      setSelectedStoreId(store.id);
                      setCurrentPage(1);
                    }}
                  >
                    <img src={store.image} alt={store.title} className="profile-store-image" />
                    <h3 className="profile-store-name">{store.title}</h3>
                    <p className="profile-store-location">{store.location}</p>
                  </div>
                ))}
              </div>

              {totalStorePages > 1 && (
                <div className="pagination">
                  <button
                    className="pagination-btn"
                    onClick={() => setStorePage(Math.max(storePage - 1, 1))}
                    disabled={storePage === 1}
                  >
                    &laquo;
                  </button>

                  {getStorePaginationPages().map((page, i) =>
                    page === 'dots' ? (
                      <span key={i} className="pagination-dots">...</span>
                    ) : (
                      <button
                        key={page}
                        className={`pagination-btn ${storePage === page ? 'active' : ''}`}
                        onClick={() => {
                          setStorePage(page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {page}
                      </button>
                    )
                  )}

                  <button
                    className="pagination-btn"
                    onClick={() => setStorePage(Math.min(storePage + 1, totalStorePages))}
                    disabled={storePage === totalStorePages}
                  >
                    &raquo;
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {(viewMode === 'regular' || (viewMode === 'store' && selectedStoreId)) && (
        <>
          {currentItems.length === 0 ? (
            <p style={{ padding: '10px' }}>პროდუქტები ვერ მოიძებნა</p>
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

              {getPaginationPages().map((page, i) =>
                page === 'dots' ? (
                  <span key={i} className="pagination-dots">...</span>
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

export default ProfilePage;
