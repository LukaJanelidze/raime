import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import HeaderNavbar from './components/HeaderNavbar';
import About from './pages/About';
import HomePage from './pages/HomePage';
import Footer from './components/Footer';
import ProfilePage from './pages/ProfilePage';
import UploadPage from './pages/UploadPage';
import SignInSignUp from './pages/SignInSignUp';
import Categories from './components/Categories';
import Stores from './components/Stores';
import Search from './components/Search';
import FilteredProductsPage from './pages/FilteredProductsPage';
import { useRef, useState } from 'react';
import HeaderSearch from './components/HeaderSearch';
import FilteredCategoryPage from './pages/FilteredCategoryPage';
import BottomBar from './components/BottomBar';
import StoresPage from './pages/StoresPage';
import StorePage from './pages/StorePage';
import ProductDetail from './pages/ProductDetail';
import ScrollToTop from './components/ScrollToTop';
import Sidebar from './components/Sidebar';
import CreateStorePage from './pages/CreateStorePage';
import ChooseStoreUpload from './pages/ChooseStoreUpload';
import FavoritesPage from './pages/FavoritesPage';
import AdvertisementSection from './components/AdvertisementSection';
import VIPPlus from './components/VIPPlus';
import VIP from './components/VIP';
import VIPPage from './pages/VIPPage';
import VIPPlusPage from './pages/VIPPlusPage';

function App() {
  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const handleInputClick = () => {
    setIsActive(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

// show the Search bar on these routes
const shouldShowSearch = [
  '/',
  '/search',
  '/stores',
  '/favorites-page',
  '/vip-page',         // ✅ VIP page
  '/vip-plus-page',    // ✅ VIP+ page
].some(path => location.pathname === path)
  || /^\/category\/[^/]+$/.test(location.pathname)
  || /^\/subcategory\/[^/]+$/.test(location.pathname)
  || /^\/subsubcategory\/[^/]+$/.test(location.pathname)
  || /^\/store\/[^/]+$/.test(location.pathname)
  || /^\/product\/[^/]+$/.test(location.pathname);

// show ad carousel right after Search on these routes
const shouldShowAdsBeforeCategories = [
  '/',
  '/vip-page',         // ✅ VIP page
  '/vip-plus-page',    // ✅ VIP+ page
].some(path => location.pathname === path)
  || /^\/category\/[^/]+$/.test(location.pathname)
  || /^\/subcategory\/[^/]+$/.test(location.pathname)
  || /^\/subsubcategory\/[^/]+$/.test(location.pathname);

  return (
    <div className="main">
      <ScrollToTop />
      <HeaderNavbar onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {shouldShowSearch && (
        <div className="search-component">
          <Search isActive={isActive} setIsActive={setIsActive} inputRef={inputRef} />
          <HeaderSearch isActive={isActive} handleInputClick={handleInputClick} />
        </div>
      )}

      {/* ✅ Show ads right after Search on specific pages */}
      {shouldShowAdsBeforeCategories && <AdvertisementSection />}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <VIPPlus />
              <Categories />
              <VIP />
              <div className="homepage-stores">
                <Stores />
                <HomePage />
              </div>
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/upload" element={<UploadPage />} />
        <Route path="/upload/store/:storeId" element={<UploadPage />} />
        <Route path="/upload/choose-store" element={<ChooseStoreUpload />} />
        <Route path="/signinsignup" element={<SignInSignUp />} />
        <Route path="/search" element={<FilteredProductsPage />} />
        <Route path="/category/:categoryName" element={<FilteredCategoryPage />} />
        <Route path="/subcategory/:subCategoryName" element={<FilteredCategoryPage />} />
        <Route path="/subsubcategory/:subSubCategoryName" element={<FilteredCategoryPage />} />
        <Route path="/stores" element={<StoresPage />} />
        <Route path="/store/:storeId" element={<StorePage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/create-store" element={<CreateStorePage />} />
        <Route path="/favorites-page" element={<FavoritesPage />} />
        <Route path="/vip-page" element={<VIPPage />} />
        <Route path="/vip-plus-page" element={<VIPPlusPage />} />
      </Routes>

      <Footer />
      <BottomBar />
    </div>
  );
}

export default App;
