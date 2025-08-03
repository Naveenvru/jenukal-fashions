import React from 'react';
import { useLanguage } from '../context/AppContext';
import './HomePage.css';

const SimpleHomePage = () => {
    const { t } = useLanguage();

    return (
        <div className="home-content" style={{ minHeight: '100vh', backgroundColor: '#f3f3f3' }}>
            <section className="hero-section" style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '4rem 2rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                        {t('welcome') || 'Welcome to Jenukal Fashions'}
                    </h1>
                    <p style={{ fontSize: '1.2rem', opacity: '0.9' }}>
                        Discover the latest trends in fashion with Prime delivery and exclusive deals
                    </p>
                </div>
            </section>

            <div className="prime-banner" style={{
                backgroundColor: '#232f3e',
                color: 'white',
                padding: '2rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h3>🚚 Prime Members get {t('freeDelivery') || 'FREE delivery'}</h3>
                    <p>Join Prime and enjoy unlimited fast, free shipping on millions of items</p>
                </div>
            </div>

            <div className="deal-banner" style={{
                backgroundColor: '#ff9900',
                color: 'white',
                padding: '2rem',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h2>🔥 {t('todaysDeals') || "Today's Deals"} - Save up to 50%</h2>
                    <p>Limited time offers on fashion essentials</p>
                </div>
            </div>

            <section className="featured-section" style={{ padding: '2rem 0' }}>
                <div className="container">
                    <div className="category-section" style={{
                        background: 'white',
                        borderRadius: '8px',
                        padding: '2rem',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        <div className="category-header">
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#0f1111' }}>
                                Featured Products
                            </h3>
                        </div>
                        <div className="category-content">
                            <div style={{
                                padding: '40px 20px',
                                textAlign: 'center',
                                color: '#666',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '8px',
                                border: '2px dashed #ddd'
                            }}>
                                <h4 style={{ marginBottom: '10px', color: '#333' }}>
                                    🛍️ Products Coming Soon!
                                </h4>
                                <p>Product catalog will be integrated here...</p>
                                <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>
                                    Navigation, cart, and language features are fully functional!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SimpleHomePage;
