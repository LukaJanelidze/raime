import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { CategoryData } from './../CategoryData';
import {
  categoryImages,
  subCategoryImages,
  subSubCategoryImages,
  allSubCategoryImages,
} from '../CategoryImages';
import './CategoriesOverlay.css';

interface Props {
  onClose: () => void;
  initialCategory: string | null;
}

const CategoriesOverlay: React.FC<Props> = ({ onClose, initialCategory }) => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory);
  const [activeSubCategory, setActiveSubCategory] = useState<string | null>(null);
  const [activeSubSubCategory, setActiveSubSubCategory] = useState<string | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
    setActiveSubCategory(null);
    setActiveSubSubCategory(null);
  }, [initialCategory]);

  const getCategories = () =>
    Object.keys(CategoryData).map((category) => ({
      title: category,
      src: categoryImages[category] || '/images/categories/default.png',
    }));

  const getSubCategories = (category: string) => {
    const subcats = CategoryData[category]?.subcategories;
    if (!subcats) return [];
    return Object.keys(subcats).map((subcat) => ({
      title: subcat,
      src: subCategoryImages[subcat] || '/images/subcategory-placeholder.png',
    }));
  };

  const getSubSubCategories = (category: string, subcategory: string) => {
    const subSubcats = CategoryData[category]?.subcategories?.[subcategory]?.subSubcategories;
    if (!subSubcats) return [];
    return Object.keys(subSubcats).map((subSubcat) => ({
      title: subSubcat,
      src: subSubCategoryImages[subSubcat] || '/images/subsubcategory-placeholder.png',
    }));
  };

  const handleClose = () => {
    setActiveCategory(null);
    setActiveSubCategory(null);
    setActiveSubSubCategory(null);
    onClose();
  };

  const handleSubCategoryClick = (subcategory: string) => {
    const hasSubSub = getSubSubCategories(activeCategory!, subcategory);
    if (hasSubSub.length === 0) {
      navigate(`/subcategory/${subcategory}`);
      handleClose();
    } else {
      setActiveSubCategory(subcategory);
      setActiveSubSubCategory(null);
    }
  };

  const handleSubSubCategoryClick = (subSubcategory: string) => {
    navigate(`/subsubcategory/${subSubcategory}`);
    handleClose();
  };

  const showBackButton =
    initialCategory === null
      ? Boolean(activeCategory || activeSubCategory || activeSubSubCategory)
      : Boolean(activeSubCategory || activeSubSubCategory);

  // ✅ Fixed back/close behavior
  const onBackOrClose = () => {
    if (activeSubSubCategory) {
      setActiveSubSubCategory(null);
    } else if (activeSubCategory) {
      setActiveSubCategory(null);
    } else if (initialCategory === null && activeCategory) {
      setActiveCategory(null);
    } else {
      handleClose();
    }
  };

  return (
    <div className="overlay">
      <div className="overlay-content">
        <div className="category-header">
          <h2 className="categoryname-title">
            {activeSubSubCategory || activeSubCategory || activeCategory || 'ყველა კატეგორია'}
          </h2>
          <button
            className={showBackButton ? 'categories-back' : 'overlay-close'}
            onClick={onBackOrClose}
            aria-label={showBackButton ? 'Back' : 'Close'}
            type="button"
          >
            {showBackButton ? <FiArrowLeft /> : '×'}
          </button>
        </div>

        {/* Top-level categories */}
        {!activeCategory && (
          <div className="overlay-categories">
            {getCategories().map((cat, i) => (
              <div
                key={i}
                className="overlay-item"
                onClick={() => {
                  const hasSubcategories = !!CategoryData[cat.title]?.subcategories;
                  if (hasSubcategories) {
                    setActiveCategory(cat.title);
                  } else {
                    navigate(`/category/${encodeURIComponent(cat.title)}`);
                    handleClose();
                  }
                }}
              >
                <div className="image-box">
                  <img src={cat.src} alt={cat.title} />
                </div>
                <span>{cat.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Subcategories with "ყველა" tile */}
        {activeCategory && !activeSubCategory && (
          <div className="overlay-categories">
            <div
              className="overlay-item"
              onClick={() => {
                navigate(`/category/${encodeURIComponent(activeCategory)}`);
                handleClose();
              }}
            >
              <div className="image-box">
                <img
                  src={allSubCategoryImages[activeCategory] || '/images/subCategoryImgs/all.png'}
                  alt="ყველა"
                />
              </div>
              <span>ყველა</span>
            </div>

            {getSubCategories(activeCategory).map((sub, i) => (
              <div
                key={i}
                className="overlay-item"
                onClick={() => handleSubCategoryClick(sub.title)}
              >
                <div className="image-box">
                  <img src={sub.src} alt={sub.title} />
                </div>
                <span>{sub.title}</span>
              </div>
            ))}
          </div>
        )}

        {/* Sub-subcategories */}
        {activeCategory && activeSubCategory && !activeSubSubCategory && (
          <div className="overlay-categories">
            {getSubSubCategories(activeCategory, activeSubCategory).map((subsub, i) => (
              <div
                key={i}
                className="overlay-item"
                onClick={() => handleSubSubCategoryClick(subsub.title)}
              >
                <div className="image-box">
                  <img src={subsub.src} alt={subsub.title} />
                </div>
                <span>{subsub.title}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesOverlay;
