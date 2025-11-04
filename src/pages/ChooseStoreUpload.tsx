import React from 'react';
import { useNavigate } from 'react-router-dom';
import { storesData } from '../StoresData';
import './ChooseStoreUpload.css';

const ChooseStoreUpload: React.FC = () => {
  const navigate = useNavigate();
  const userId = '1';
  const userStores = storesData.filter(store => store.ownerId === userId);

  const handleSelectStore = (storeId: string) => {
    navigate(`/upload/store/${storeId}`);
  };

  return (
    <div className="choose-store-container">
      <h2 className="choose-store-title">აირჩიე მაღაზია</h2>

      {userStores.length === 0 ? (
        <p>თქვენ არ გაქვთ მაღაზიები</p>
      ) : (
        <div className="choose-store-grid">
          {userStores.map(store => (
            <div
              key={store.id}
              className="choose-store-card"
              onClick={() => handleSelectStore(store.id)}
            >
              <img src={store.image} alt={store.title} className="choose-store-image" />
              <h3>{store.title}</h3>
              <p>{store.location}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChooseStoreUpload;
