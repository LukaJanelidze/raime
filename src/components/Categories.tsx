import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CategoryData as Data } from './../CategoryData';
import { FiMenu } from 'react-icons/fi';
import CategoriesOverlay from './CategoriesOverlay';
import { categoryImages } from '../CategoryImages';
import './Categories.css';

const chunkArray = <T,>(arr: T[], size: number): T[][] => {
  const result: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

const Categories: React.FC = () => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [initialCategory, setInitialCategory] = useState<string | null>(null);
  const navigate = useNavigate();

  const categories = Object.keys(Data).map(category => ({
    title: category,
    src: categoryImages[category] || '/images/categories/default.png',
  }));

  const chunks = chunkArray(categories, 7);

  const onCategoryClick = (category: string) => {
    const hasSubcategories = !!Data[category]?.subcategories;

    if (hasSubcategories) {
      setInitialCategory(category);
      setShowOverlay(true);
    } else {
      navigate(`/category/${encodeURIComponent(category)}`);
    }
  };

  return (
    <div className="categories-container">
      <div className="categories-title-section">
        <h1>კატეგორიები</h1>
        <hr className="categories-hr" />
      </div>

      <div className="categories-wrapper">
        {chunks.map((chunk, i) => (
          <div className="category-block" key={i}>
            <div
              className="category-filter-button"
              onClick={() => {
                setInitialCategory(null);
                setShowOverlay(true);
              }}
            >
              <div className="categories-three-lines">
                <FiMenu />
              </div>
              <div className="all-categories-title">
                <span>ყველა კატეგორია</span>
              </div>
            </div>

            {chunk.map((item, j) => (
              <div
                className="category-item"
                key={j}
                onClick={() => onCategoryClick(item.title)}
              >
                <img src={item.src} alt={item.title} />
                <div className="item-title">{item.title}</div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {showOverlay && (
        <CategoriesOverlay
          initialCategory={initialCategory}
          onClose={() => setShowOverlay(false)}
        />
      )}
    </div>
  );
};

export default Categories;
