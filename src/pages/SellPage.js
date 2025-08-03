import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import products from '../data/products';
import './SellPage.css';

const SellPage = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="sell-page">
            <div className="container">
                <div className="sell-header">
                    <h1>💰 Sell on Jenukal</h1>
                    <p>Turn your products into profit! Choose items to sell and earn money.</p>
                </div>

                {!isAuthenticated && (
                    <div className="auth-prompt">
                        <h3>Sign in to start selling</h3>
                        <p>Create an account to list items and start earning money today!</p>
                    </div>
                )}

                <div className="sell-categories">
                    <h2>Available Products to Sell</h2>
                    <div className="products-grid">
                        {products.map(product => (
                            <div key={product.id} className="sell-product-card">
                                <img src={product.image} alt={product.name} />
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <div className="pricing-info">
                                        <span className="original-price">Original: ₹{product.price}</span>
                                        <span className="margin">Margin: {product.sellMargin}%</span>
                                        <span className="commission">Commission: {product.affiliateCommission}%</span>
                                    </div>
                                    <Link 
                                        to={`/sell/${product.id}`} 
                                        className="sell-btn"
                                        style={{ 
                                            textDecoration: 'none',
                                            display: 'inline-block',
                                            padding: '8px 16px',
                                            backgroundColor: '#ff9900',
                                            color: 'white',
                                            borderRadius: '4px',
                                            marginTop: '10px'
                                        }}
                                    >
                                        Sell This Item
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="selling-info">
                    <h2>How Selling Works</h2>
                    <div className="info-grid">
                        <div className="info-card">
                            <h3>📋 List Your Items</h3>
                            <p>Choose products from our catalog and set your selling price with built-in profit margins.</p>
                        </div>
                        <div className="info-card">
                            <h3>💸 Earn Profits</h3>
                            <p>Make money on every sale with our suggested margins and transparent profit calculator.</p>
                        </div>
                        <div className="info-card">
                            <h3>🔗 Share & Earn</h3>
                            <p>Share products on social media and earn affiliate commissions on referral sales.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellPage;
