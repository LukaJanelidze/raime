import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css'; // Reuse sidebar styles from there

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      <nav className={`sidebar ${isOpen ? 'open' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="close-button-box">
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>

        <div className="nav-content">
          <ul>
            <li className="navbar-homebutton"><Link to="/" onClick={onClose}>მთავარი</Link></li>
            <li><Link to="/profile" onClick={onClose}>პროფილი</Link></li>
            <li><Link to="/favorites-page" onClick={onClose}>ფავორიტები</Link></li>
            <li><Link to="/contact" onClick={onClose}>კონტაქტი</Link></li>
          </ul>
          <Link to="/signinsignup" onClick={onClose} className="signinsignup-button-header">შესვლა</Link>
        </div>
      </nav>

      {isOpen && <div className="headernavbar-overlay" onClick={onClose}></div>}
    </>
  );
};

export default Sidebar;
