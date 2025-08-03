import React from 'react';
import { useLanguage } from '../context/AppContext';
import ProductList from '../components/Products/ProductList';
import './HomePage.css';

const HomePage = () => {
    const { t } = useLanguage();

    return (
        <div className="home-content">
            <section className="hero-section">
                <div className="container">
                    <h1>{t('welcome')}</h1>
                    <p>Discover the latest trends in fashion with Prime delivery and exclusive deals</p>
                </div>
            </section>

            <div className="prime-banner">
                <div className="container">
                    <h3>🚚 Prime Members get {t('freeDelivery')}</h3>
                    <p>Join Prime and enjoy unlimited fast, free shipping on millions of items</p>
                </div>
            </div>

            <div className="deal-banner">
                <div className="container">
                    <h2>🔥 {t('todaysDeals')} - Save up to 50%</h2>
                    <p>Limited time offers on fashion essentials</p>
                </div>
            </div>

            <section className="featured-section">
                <div className="container">
                    <div className="category-section">
                        <div className="category-header">
                            <h3>Featured Products</h3>
                        </div>
                        <div className="category-content">
                            <ProductList />
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Get to Know Us</h4>
                        <ul>
                            <li><a href="#about">About Jenukal</a></li>
                            <li><a href="#careers">Careers</a></li>
                            <li><a href="#press">Press Releases</a></li>
                            <li><a href="#investor">Investor Relations</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Make Money with Us</h4>
                        <ul>
                            <li><a href="#sell">Sell products on Jenukal</a></li>
                            <li><a href="#affiliate">Become an Affiliate</a></li>
                            <li><a href="#advertise">Advertise Your Products</a></li>
                            <li><a href="#independent">See More Ways</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Jenukal Payment Products</h4>
                        <ul>
                            <li><a href="#business-card">Business Card</a></li>
                            <li><a href="#shop-points">Shop with Points</a></li>
                            <li><a href="#reload">Reload Your Balance</a></li>
                            <li><a href="#currency">Currency Converter</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Let Us Help You</h4>
                        <ul>
                            <li><a href="#account">Your Account</a></li>
                            <li><a href="#orders">Your Orders</a></li>
                            <li><a href="#shipping">Shipping Rates & Policies</a></li>
                            <li><a href="#returns">Returns & Replacements</a></li>
                            <li><a href="#help">Help</a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;