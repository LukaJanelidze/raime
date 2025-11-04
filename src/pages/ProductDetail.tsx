import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsData } from '../ProductsData';
import './ProductDetail.css';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

// ⬇️ add these
import VIPPlus from '../components/VIPPlus';
import VIP from '../components/VIP';

/** ───────── VIP (front-end only) ───────── **/
type VipTier = 'none' | 'vip' | 'vipPlus';

const VIP_PRICE = 1.0;      // 1 ₾
const VIP_PLUS_PRICE = 5.0; // 5 ₾
const VIP_LS_KEY = 'vipTiers'; // { [productId]: 'none'|'vip'|'vipPlus' }
const DELETED_LS_KEY = 'deletedProducts'; // string[] of productIds

const formatPrice = (v: number) => (v < 1 ? `${Math.round(v * 100)} თეთრი` : `${v.toFixed(2)} ₾`);

/** helpers for localStorage */
const loadVipTier = (pid: string): VipTier => {
  const map = JSON.parse(localStorage.getItem(VIP_LS_KEY) || '{}');
  return map[pid] || 'none';
};
const saveVipTier = (pid: string, tier: VipTier) => {
  const map = JSON.parse(localStorage.getItem(VIP_LS_KEY) || '{}');
  map[pid] = tier;
  localStorage.setItem(VIP_LS_KEY, JSON.stringify(map));
};

const isDeleted = (pid: string) => {
  const arr: string[] = JSON.parse(localStorage.getItem(DELETED_LS_KEY) || '[]');
  return arr.includes(pid);
};
const markDeleted = (pid: string) => {
  const arr: string[] = JSON.parse(localStorage.getItem(DELETED_LS_KEY) || '[]');
  if (!arr.includes(pid)) {
    arr.push(pid);
    localStorage.setItem(DELETED_LS_KEY, JSON.stringify(arr));
  }
};
/** ───────────────────────────────────────── **/

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = productsData.find((p) => p.id === id);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showPhone, setShowPhone] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [vipTier, setVipTier] = useState<VipTier>('none');

  // ⬇️ state for overlay
  const [showConfirm, setShowConfirm] = useState(false);

  // Helper for safe back/fallback
  const goAway = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  useEffect(() => {
    const favIds = JSON.parse(localStorage.getItem('favorites') || '[]');
    if (product) {
      // If already deleted, leave immediately
      if (isDeleted(product.id)) {
        goAway();
        return;
      }
      setIsFavorited(favIds.includes(product.id));
      setVipTier(loadVipTier(product.id)); // load saved VIP status
    }
  }, [product]);

  const toggleFavorite = () => {
    const favIds = JSON.parse(localStorage.getItem('favorites') || '[]');
    let updated;

    if (product) {
      if (favIds.includes(product.id)) {
        updated = favIds.filter((fid: string) => fid !== product.id);
      } else {
        updated = [...favIds, product.id];
      }

      localStorage.setItem('favorites', JSON.stringify(updated));
      setIsFavorited(!isFavorited);
    }
  };

  if (!product) return <p>პროდუქტი ვერ მოიძებნა.</p>;

  const selectedImage = product.images[selectedImageIndex];

  // ⬇️ delete handlers
  const handleDeleteClick = () => setShowConfirm(true);
  const handleCancelDelete = () => setShowConfirm(false);
  const handleConfirmDelete = () => {
    if (!product) return;
    markDeleted(product.id);
    setShowConfirm(false);
    goAway();
  };

  // ⬇️ ESC to close overlay
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowConfirm(false);
    };
    if (showConfirm) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showConfirm]);

  return (
    <div className="details-and-vip-vipplus">
      <div className="product-detail-container">
        <div className="product-delete-box">
          {/* ⬇️ Replaced with DELETE button */}
          <button className="product-delete-btn" onClick={handleDeleteClick}>
            პროდუქტის წაშლა
          </button>
        </div>

        <div className="product-detail-pictures-name-info">
          {/* LEFT SIDE - Images */}
          <div className="product-detail-pictures-box">
            <div className="product-detail-main-box">
              <img
                src={selectedImage}
                alt={product.name}
                className="product-detail-main-image"
              />
            </div>

            <div className="product-detail-gallery">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name}-${index}`}
                  className={`product-thumbnail ${selectedImageIndex === index ? 'active' : ''}`}
                  onClick={() => setSelectedImageIndex(index)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - Info */}
          <div className="product-name-info-box">
            <h1 className="product-detail-name">{product.name}</h1>

            {/* inline badge under name (optional) */}
            {vipTier !== 'none' && (
              <div
                className={`vip-badge-inline ${vipTier === 'vipPlus' ? 'plus' : ''}`}
                style={{ marginTop: 6, alignSelf: 'flex-start' }}
              >
                {vipTier === 'vipPlus' ? 'VIP+' : 'VIP'}
              </div>
            )}

            <hr className="product-detail-hr" />
            <div className="product-detail-info">
              <div className="product-detail-p">
                <p className="product-detail-price">
                  ფასი: <span>{product.price} ₾</span>
                </p>
                <p>
                  <strong>ადგილმდებარეობა:</strong> {product.location}
                </p>
                <p>
                  <strong>კატეგორია:</strong> {product.category}
                </p>

                {/* LIKE-A-NEW */}
                {product.likeANew && (
                  <p className="product-like-new-line">
                    <strong>მდგომარეობა:</strong>{' '}
                    <span className="like-new-pill">ახალივით</span>
                  </p>
                )}
              </div>

              {showPhone ? (
                <a href={`tel:${product.phone}`} className="product-phone">
                  📞 {product.phone}
                </a>
              ) : (
                <button className="reveal-phone-btn" onClick={() => setShowPhone(true)}>
                  ნომრის ნახვა 📞
                </button>
              )}
            </div>

            <button className="favorite-detail-btn" onClick={toggleFavorite}>
              {isFavorited ? (
                <>
                  <FaHeart className="favorite-icon" /> ფავორიტებიდან წაშლა
                </>
              ) : (
                <>
                  <FaRegHeart className="favorite-icon" /> დამატე ფავორიტებში
                </>
              )}
            </button>
          </div>
        </div>

        {/* ATTRIBUTES */}
        {product.attributes && Object.keys(product.attributes).length > 0 && (
          <div className="product-attributes-box">
            <h4>მახასიათებლები</h4>
            <div className="product-attributes-grid">
              {Object.entries(product.attributes).map(([key, value]) => (
                <div key={key} className="product-attribute-item">
                  <strong>{key}</strong>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DESCRIPTION */}
        <div className="product-description-box">
          <h4>აღწერა</h4>
          <p>{product.description}</p>
        </div>

        {/* VIP SECTION (separate, full-width) */}
        <div className="vip-upgrade-section">
          <h4 className="vip-section-title">პროდუქტის გამორჩეული გამოჩენა</h4>

          <div className="vip-options">
            <label className="vip-option">
              <input
                type="radio"
                name="vip-tier"
                checked={vipTier === 'none'}
                onChange={() => setVipTier('none')}
              />
              არა
            </label>

            <label className="vip-option">
              <input
                type="radio"
                name="vip-tier"
                checked={vipTier === 'vip'}
                onChange={() => setVipTier('vip')}
              />
              VIP: <span className="vip-price">{formatPrice(VIP_PRICE)}</span>
            </label>

            <label className="vip-option">
              <input
                type="radio"
                name="vip-tier"
                checked={vipTier === 'vipPlus'}
                onChange={() => setVipTier('vipPlus')}
              />
              VIP+: <span className="vip-price">{formatPrice(VIP_PLUS_PRICE)}</span>
            </label>
          </div>

          <button
            className="vip-save-btn"
            onClick={() => {
              if (!product) return;
              saveVipTier(product.id, vipTier);
              alert(
                vipTier === 'none'
                  ? 'VIP გამორთულია ამ პროდუქტზე.'
                  : `პროდუქტი აღნიშვნილია როგორც ${vipTier === 'vipPlus' ? 'VIP+' : 'VIP'}.`
              );
            }}
          >
            დამახსოვრება
          </button>
        </div>
      </div>

      {/* ⬇️ VIP+ and VIP strips under the detail page */}
      <section className="pd-vips">
        <VIPPlus />
        <VIP />
      </section>

      {/* ⬇️ Confirmation Overlay */}
      {showConfirm && (
        <div className="confirm-overlay" role="dialog" aria-modal="true">
          <div className="confirm-modal">
            <h3>დარწმუნებული ხარ, რომ გინდა პროდუქტის წაშლა?</h3>
            <div className="confirm-actions">
              <button className="confirm-yes" onClick={handleConfirmDelete}>დიახ, წაშალე</button>
              <button className="confirm-no" onClick={handleCancelDelete}>გაუქმება</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
