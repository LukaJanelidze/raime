import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import './UploadPage.css';
import { CategoryData } from './../CategoryData';

const VIP_PRICE = 1.0;      // VIP: 1 ₾
const VIP_PLUS_PRICE = 5.0; // VIP+: 5 ₾

// Helper: nicely format tetri vs ₾
const formatPrice = (v: number) => {
  if (!v) return 'უფასო';
  if (v < 1) return `${Math.round(v * 100)} თეთრი`;
  return `${v.toFixed(2)} ₾`;
};

const UploadPage: React.FC = () => {
  const { storeId } = useParams();
  const isStoreUpload = !!storeId;
  const uploadCost = isStoreUpload ? 0.0 : 0.20;

  const [category, setCategory] = useState('');
  const [subcategory, setSubcategory] = useState('');
  const [subSubcategory, setSubSubcategory] = useState('');
  const [formData, setFormData] = useState<{ [key: string]: string }>({});
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showForm, setShowForm] = useState(false);
  const [location, setLocation] = useState('');

  // VIP tier: 'none' | 'vip' | 'vipPlus'
  const [vipTier, setVipTier] = useState<'none' | 'vip' | 'vipPlus'>('none');

  const isVIP = vipTier === 'vip' || vipTier === 'vipPlus';
  const isVIPPlus = vipTier === 'vipPlus';

  // Total cost (upload + VIP/VIP+ if selected)
  const vipAddon = vipTier === 'vip' ? VIP_PRICE : vipTier === 'vipPlus' ? VIP_PLUS_PRICE : 0;
  const totalCost = uploadCost + vipAddon;

  const georgiaLocations = [
    'თბილისი','ბათუმი','ქუთაისი','რუსთავი','გორი','ფოთი','ზუგდიდი','სამტრედია',
    'თელავი','ოზურგეთი','ახალციხე','საჩხერე','ქობულეთი','ბორჯომი','მარნეული','ახალქალაქი','სენაკი'
  ];

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 300)}px`;
    }
  }, [description]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setCategory(selected);
    setSubcategory('');
    setSubSubcategory('');
    setFormData({});
    setShowForm(false);
  };

  const handleSubcategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setSubcategory(selected);
    setSubSubcategory('');
    setFormData({});
    setShowForm(false);
  };

  const handleSubSubcategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setSubSubcategory(selected);
    setFormData({});
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selected = Array.from(e.target.files).slice(0, 6 - images.length);
      setImages(prev => [...prev, ...selected]);
    }
  };

  const handleDeleteImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) newErrors.name = 'სახელი აუცილებელია';
    if (!description.trim()) newErrors.description = 'აღწერა აუცილებელია';
    if (!location.trim()) newErrors.location = 'მდებარეობა აუცილებელია';
    if (images.length === 0) newErrors.images = 'გთხოვთ, ატვირთეთ მინიმუმ ერთი ფოტო';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    console.log({
      storeId,
      category,
      subcategory,
      subSubcategory,
      formData,
      name,
      description,
      images,
      location,
      uploadCost,
      vipTier,
      isVIP,
      isVIPPlus,
      vipCost: vipAddon,
      totalCost
    });

    const basePart = isStoreUpload
      ? (isVIP ? `VIP${isVIPPlus ? '+' : ''}: ${formatPrice(vipAddon)}` : 'მაღაზიის მომხმარებლისთვის ატვირთვა უფასოა')
      : `ატვირთვა: ${formatPrice(uploadCost)}`;

    const vipPart = !isStoreUpload && isVIP ? ` + VIP${isVIPPlus ? '+' : ''}: ${formatPrice(vipAddon)}` : '';
    const totalPart = `ჯამში: ${formatPrice(totalCost)}`;

    alert(`პროდუქტი წარმატებით აიტვირთა!\n${basePart}${vipPart}\n${totalPart}`);
  };

  const getAttributes = (): string[] => {
    if (
      category &&
      subcategory &&
      subSubcategory &&
      CategoryData[category]?.subcategories?.[subcategory]?.subSubcategories?.[subSubcategory]
    ) {
      return CategoryData[category].subcategories![subcategory].subSubcategories![subSubcategory].attributes;
    }
    if (category && subcategory && CategoryData[category]?.subcategories?.[subcategory]?.attributes) {
      return CategoryData[category].subcategories![subcategory].attributes!;
    }
    if (category && CategoryData[category]?.attributes) {
      return CategoryData[category].attributes!;
    }
    return [];
  };

  useEffect(() => {
    const hasSubSub =
      category && subcategory && CategoryData[category]?.subcategories?.[subcategory]?.subSubcategories;
    setShowForm(hasSubSub ? !!subSubcategory : !!subcategory);
  }, [category, subcategory, subSubcategory]);

  return (
    <div className="upload-page">
      <h1 className="upload-product-title">ატვირთეთ პროდუქტი</h1>

      {/* Header price reflects upload + VIP/VIP+ if selected */}
      <p className="upload-cost-info">
        ატვირთვის საფასური:{' '}
        {isStoreUpload
          ? (isVIP ? <span>{formatPrice(vipAddon)}</span> : 'უფასო (მაღაზიაში)')
          : <span>{formatPrice(totalCost)}</span>}
      </p>

      {/* VIP tier selector under the price */}
      <p className='vip-question'>გსურთ თქვენი პროდუქტი უფრო მეტმა ნახოს?</p>
      <div className="vip-top-row">
        <span className="vip-option">
          <input
            id="vip-none"
            type="radio"
            name="vip-tier"
            checked={vipTier === 'none'}
            onChange={() => setVipTier('none')}
          />
          <label htmlFor="vip-none">არა</label>
        </span>

        <span className="vip-option">
          <input
            id="vip-basic"
            type="radio"
            name="vip-tier"
            checked={vipTier === 'vip'}
            onChange={() => setVipTier('vip')}
          />
          <label htmlFor="vip-basic">VIP: <span className="vip-price">{formatPrice(VIP_PRICE)}</span></label>
        </span>

        <span className="vip-option">
          <input
            id="vip-plus"
            type="radio"
            name="vip-tier"
            checked={vipTier === 'vipPlus'}
            onChange={() => setVipTier('vipPlus')}
          />
          <label htmlFor="vip-plus">VIP+: <span className="vip-price">{formatPrice(VIP_PLUS_PRICE)}</span></label>
        </span>
      </div>

      <div className="dropdowns">
        <label className="upload-page-label">
          კატეგორია
          <select value={category} onChange={handleCategoryChange}>
            <option value="">აირჩიეთ კატეგორია</option>
            {Object.keys(CategoryData).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>

        {category && CategoryData[category]?.subcategories && (
          <label className="upload-page-label">
            ქვეკატეგორია
            <select value={subcategory} onChange={handleSubcategoryChange}>
              <option value="">აირჩიეთ ქვეკატეგორია</option>
              {Object.keys(CategoryData[category].subcategories!).map(sub => (
                <option key={sub} value={sub}>{sub}</option>
              ))}
            </select>
          </label>
        )}

        {subcategory && CategoryData[category]?.subcategories?.[subcategory]?.subSubcategories && (
          <label className="upload-page-label">
            ჩამონათვალი
            <select value={subSubcategory} onChange={handleSubSubcategoryChange}>
              <option value="">აირჩიეთ ჩამოთვლილთაგან</option>
              {Object.keys(
                CategoryData[category].subcategories![subcategory].subSubcategories!
              ).map(subSub => (
                <option key={subSub} value={subSub}>{subSub}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      {showForm && (
        <form className="upload-form" onSubmit={handleSubmit} noValidate>
          <label className="upload-page-label">
            მდებარეობა
            <select value={location} onChange={(e) => setLocation(e.target.value)} required>
              <option value="">აირჩიეთ მდებარეობა</option>
              {georgiaLocations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
            {errors.location && <div className="error">{errors.location}</div>}
          </label>

          <label className="upload-page-label">
            პროდუქტის სახელი
            <input type="text" value={name} onChange={e => setName(e.target.value)} required />
            {errors.name && <div className="error">{errors.name}</div>}
          </label>

          <label className="upload-page-label">
            აღწერა
            <textarea
              ref={textareaRef}
              className="upload-page-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            {errors.description && <div className="error">{errors.description}</div>}
          </label>

          {getAttributes().map(attr => (
            <label key={attr} className="upload-page-label">
              {attr}
              <input
                type="text"
                name={attr}
                value={formData[attr] || ''}
                onChange={handleInputChange}
              />
            </label>
          ))}

          <div className="upload-image">
            <label htmlFor="file-upload" className="custom-file-upload">აირჩიეთ ფოტო</label>
            <input
              id="file-upload"
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              className="input-field"
              disabled={images.length >= 5}
            />
            {errors.images && <div className="error-file-upload">{errors.images}</div>}

            <div className="image-preview-container">
              {images.map((img, i) => (
                <div className="image-wrapper" key={i}>
                  <button type="button" className="delete-button" onClick={() => handleDeleteImage(i)}>×</button>
                  <img src={URL.createObjectURL(img)} alt="Preview" className="preview-image" />
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="upload-page-submit">ატვირთვა</button>
        </form>
      )}
    </div>
  );
};

export default UploadPage;
