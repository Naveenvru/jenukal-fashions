import React, { useState } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { useCart, useLanguage } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import AuthModal from './AuthModal';
import './Navbar-Clean.css';

const Navbar = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [showMainMenu, setShowMainMenu] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState('signin'); // 'signin' or 'signup'
    
    const { getCartCount } = useCart();
    const { t } = useLanguage();
    const { user, signOut, isAuthenticated } = useAuth();
    const history = useHistory();

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Search query:', searchQuery);
        window.showToast(`Searching for: ${searchQuery}`, 'info');
    };

    const handleSignOut = () => {
        signOut();
        setShowMainMenu(false);
        window.showToast('Signed out successfully', 'success');
    };

    const openAuthModal = (mode) => {
        setAuthMode(mode);
        setShowAuthModal(true);
        setShowMainMenu(false);
    };

    const categories = [
        { name: 'Fashion', path: '/fashion', icon: '👗' },
        { name: 'Electronics', path: '/electronics', icon: '📱' },
        { name: 'Home & Garden', path: '/home-garden', icon: '🏠' },
        { name: 'Beauty', path: '/beauty', icon: '💄' },
        { name: 'Sports', path: '/sports', icon: '⚽' },
        { name: 'Books', path: '/books', icon: '📚' }
    ];

    return (
        <>
            <nav className="jenukal-navbar">
                <div className="navbar-container">
                    {/* Left: Menu & Profile Dropdown */}
                    <div className="navbar-left">
                        <div className="main-menu-wrapper">
                            <button 
                                className="main-menu-trigger"
                                onClick={() => setShowMainMenu(!showMainMenu)}
                            >
                                <span className="hamburger">☰</span>
                                <span className="menu-text">
                                    {isAuthenticated ? `Hello, ${user.name}` : 'Menu'}
                                </span>
                            </button>

                            {showMainMenu && (
                                <div className="main-menu-dropdown">
                                    {/* Profile Section */}
                                    <div className="menu-section profile-section">
                                        {isAuthenticated ? (
                                            <div className="user-info">
                                                <div className="user-avatar">👤</div>
                                                <div className="user-details">
                                                    <h4>{user.name}</h4>
                                                    <p>{user.email}</p>
                                                    <small>Member since {user.joinDate}</small>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="auth-buttons">
                                                <button 
                                                    className="auth-btn signin-btn"
                                                    onClick={() => openAuthModal('signin')}
                                                >
                                                    Sign In
                                                </button>
                                                <button 
                                                    className="auth-btn signup-btn"
                                                    onClick={() => openAuthModal('signup')}
                                                >
                                                    Sign Up
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* Categories Section */}
                                    <div className="menu-section">
                                        <h4 className="section-title">Shop by Category</h4>
                                        {categories.map(category => (
                                            <Link 
                                                key={category.name}
                                                to={category.path}
                                                className="menu-item"
                                                onClick={() => setShowMainMenu(false)}
                                            >
                                                <span className="item-icon">{category.icon}</span>
                                                <span>{category.name}</span>
                                            </Link>
                                        ))}
                                    </div>

                                    {/* Selling Section */}
                                    <div className="menu-section">
                                        <h4 className="section-title">Selling</h4>
                                        <Link 
                                            to="/sell"
                                            className="menu-item"
                                            onClick={() => setShowMainMenu(false)}
                                        >
                                            <span className="item-icon">💰</span>
                                            <span>Sell on Jenukal</span>
                                        </Link>
                                        {isAuthenticated && (
                                            <>
                                                <Link 
                                                    to="/affiliate"
                                                    className="menu-item"
                                                    onClick={() => setShowMainMenu(false)}
                                                >
                                                    <span className="item-icon">🤝</span>
                                                    <span>Affiliate Program</span>
                                                    {user.isAffiliate && <span className="badge">Active</span>}
                                                </Link>
                                                <div className="menu-item earnings">
                                                    <span className="item-icon">💎</span>
                                                    <span>Earnings: ₹{user.earnings || 0}</span>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {/* Account Section */}
                                    {isAuthenticated && (
                                        <div className="menu-section">
                                            <h4 className="section-title">Your Account</h4>
                                            <Link 
                                                to="/profile"
                                                className="menu-item"
                                                onClick={() => setShowMainMenu(false)}
                                            >
                                                <span className="item-icon">👤</span>
                                                <span>Manage Profile</span>
                                            </Link>
                                            <Link 
                                                to="/orders"
                                                className="menu-item"
                                                onClick={() => setShowMainMenu(false)}
                                            >
                                                <span className="item-icon">📦</span>
                                                <span>Your Orders</span>
                                            </Link>
                                            <Link 
                                                to="/wishlist"
                                                className="menu-item"
                                                onClick={() => setShowMainMenu(false)}
                                            >
                                                <span className="item-icon">❤️</span>
                                                <span>Your Wishlist</span>
                                            </Link>
                                            <button 
                                                className="menu-item signout-btn"
                                                onClick={handleSignOut}
                                            >
                                                <span className="item-icon">🚪</span>
                                                <span>Sign Out</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Center: Logo & Search */}
                    <div className="navbar-center">
                        <Link to="/" className="navbar-logo">
                            <span className="logo-text">Jenukal</span>
                            <span className="logo-domain">.fashions</span>
                        </Link>

                        <div className="navbar-search">
                            <form onSubmit={handleSearch} className="search-form">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search Jenukal Fashions"
                                    className="search-input"
                                />
                                <button type="submit" className="search-button">
                                    🔍
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Right: Cart */}
                    <div className="navbar-right">
                        <Link to="/cart" className="cart-link">
                            <div className="cart-icon">
                                🛒
                                <span className="cart-count">{getCartCount()}</span>
                            </div>
                            <span className="cart-text">{t('cart')}</span>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Auth Modal */}
            <AuthModal 
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                mode={authMode}
                onSwitchMode={setAuthMode}
            />

            {/* Overlay for menu */}
            {showMainMenu && (
                <div 
                    className="menu-overlay"
                    onClick={() => setShowMainMenu(false)}
                />
            )}
        </>
    );
};

export default Navbar;