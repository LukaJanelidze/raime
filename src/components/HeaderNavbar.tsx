import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu } from 'react-icons/fi';
import './HeaderNavbar.css';
import Search from './Search';

interface HeaderNavbarProps {
  onMenuClick: () => void;
}

const HeaderNavbar: React.FC<HeaderNavbarProps> = ({ onMenuClick }) => {
  const [isActive, setIsActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSearchClick = () => {
    setIsActive(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowSearch(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (path: string) => {
    if (window.location.pathname === path) {
      window.scrollTo(0, 0);
    } else {
      navigate(path);
    }
  };

  return (
    <header className="header-navbar">
      <span className="header-homebutton">
        <button onClick={() => handleNavigate('/')} className="header-homebutton-button">
          <img src="/images/logo.png" alt="Logo" />
        </button>
      </span>

      <Search isActive={isActive} setIsActive={setIsActive} inputRef={inputRef} />

      <div className="header-right">
        {showSearch && (
          <button className="search-button" onClick={handleSearchClick}>
            <FiSearch />
          </button>
        )}
        <button className="menu-button" onClick={onMenuClick}>
          <FiMenu />
        </button>
        <div className='header-buttons-desktop'>
            <ul>
            <li><Link to="/profile">პროფილი</Link></li>
            <li><Link to="/contact">კონტაქტი</Link></li>
            <li><Link to="/favorites-page">ფავორიტები</Link></li>
            <li><Link to="/signinsignup" className="signinsignup-button-header-desktop">შესვლა</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default HeaderNavbar;
