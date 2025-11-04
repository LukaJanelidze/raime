import React, { useRef, useState, useEffect } from 'react';
import './CreateStorePage.css';

const CreateStorePage: React.FC = () => {
  const [storeName, setStoreName] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const creationCost = 20.00;

  const georgiaLocations = [
    'თბილისი', 'ბათუმი', 'ქუთაისი', 'რუსთავი', 'გორი', 'ფოთი',
    'ზუგდიდი', 'სამტრედია', 'თელავი', 'ოზურგეთი', 'ახალციხე',
    'საჩხერე', 'ქობულეთი', 'ბორჯომი', 'მარნეული', 'ახალქალაქი', 'სენაკი',
  ];

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 300)}px`;
    }
  }, [description]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleDeleteImage = () => {
    setImage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};
    if (!storeName.trim()) newErrors.storeName = 'მაღაზიის სახელი აუცილებელია';
    if (!location.trim()) newErrors.location = 'მდებარეობა აუცილებელია';
    if (!description.trim()) newErrors.description = 'აღწერა აუცილებელია';
    if (!image) newErrors.image = 'გთხოვთ, ატვირთეთ ლოგო ან ფოტო';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    alert(`მაღაზია წარმატებით შეიქმნა! გადახდილია ${creationCost} ლარი.`);
    console.log({ storeName, location, description, image });
  };

  return (
    <div className="stores-create-page">
      <h1 className="stores-create-stores-title">შექმენი მაღაზია</h1>
      <p className="stores-create-price">
        შექმნის ღირებულება: <span>20 ლარი</span>
      </p>

      <form className="stores-create-form" onSubmit={handleSubmit} noValidate>
        <label className="stores-create-page-label">
          მაღაზიის სახელი
          <input
            type="text"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
          />
          {errors.storeName && <div className="error">{errors.storeName}</div>}
        </label>

        <label className="stores-create-page-label">
          მდებარეობა
          <select value={location} onChange={(e) => setLocation(e.target.value)}>
            <option value="">აირჩიეთ მდებარეობა</option>
            {georgiaLocations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
          {errors.location && <div className="error">{errors.location}</div>}
        </label>

        <label className="stores-create-page-label">
          მაღაზიის აღწერა
          <textarea
            ref={textareaRef}
            className="stores-create-page-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          {errors.description && <div className="error">{errors.description}</div>}
        </label>

        <div className="stores-upload-image">
          <label htmlFor="stores-file-upload" className="stores-custom-file-upload">
            აირჩიეთ ფოტო
          </label>
          <input
            id="stores-file-upload"
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="input-field"
          />
          {errors.image && <div className="stores-error-file-upload">{errors.image}</div>}
        </div>

        {image && (
          <div className="stores-image-preview-container">
            <div className="stores-image-wrapper">
              <button
                type="button"
                className="stores-delete-button"
                onClick={handleDeleteImage}
              >
                ×
              </button>
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="stores-preview-image"
              />
            </div>
          </div>
        )}

        <div className="stores-upload-image">
          <button type="submit" className="stores-create-page-submit">
            შექმნა
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateStorePage;
