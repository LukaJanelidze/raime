import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHome, FaList, FaPlusCircle, FaHeart, FaUser } from 'react-icons/fa';
import './BottomBar.css';
import CategoriesOverlay from './CategoriesOverlay';

const BottomBar: React.FC = () => {
  const [showCategoriesOverlay, setShowCategoriesOverlay] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    if (window.location.pathname === path) {
      window.scrollTo(0, 0);
    } else {
      navigate(path);
    }
  };

  return (
    <>
      <div className="bottom-bar">
        <button onClick={() => handleNavigate('/')} className="bottom-bar-button">
          <FaHome className="icon" />
          <span>მთავარი</span>
        </button>

        <button
          className="bottombar-category"
          onClick={() => setShowCategoriesOverlay(true)}
        >
          <FaList className="icon" />
          <span>კატეგორიები</span>
        </button>

        <button
          onClick={() => handleNavigate('/profile')}
          className="add-button"
        >
          <FaPlusCircle className="icon add-icon" />
          <span>დაამატე</span>
        </button>

        <button
          onClick={() => handleNavigate('/favorites-page')}
          className="bottom-bar-button"
        >
          <FaHeart className="icon" />
          <span>ფავორიტები</span>
        </button>

        <button
          onClick={() => handleNavigate('/signinsignup')}
          className="bottom-bar-button"
        >
          <FaUser className="icon" />
          <span>შესვლა</span>
        </button>
      </div>

      {showCategoriesOverlay && (
        <CategoriesOverlay
          initialCategory={null}
          onClose={() => setShowCategoriesOverlay(false)}
        />
      )}
    </>
  );
};

export default BottomBar;
