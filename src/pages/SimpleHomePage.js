import React from 'react';
import './HomePage.css';

const HomePage = () => {
    return (
        <div className="home-content">
            <section className="hero-section">
                <div className="container">
                    <h1>Welcome to Jenukal Fashions</h1>
                    <p>Discover the latest trends in fashion with Prime delivery and exclusive deals</p>
                </div>
            </section>

            <div className="prime-banner">
                <div className="container">
                    <h3>🚚 Prime Members get FREE Delivery</h3>
                    <p>Join Prime and enjoy unlimited fast, free shipping on millions of items</p>
                </div>
            </div>

            <div className="deal-banner">
                <div className="container">
                    <h2>🔥 Today's Deals - Save up to 50%</h2>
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
                            <p>Products will be displayed here...</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
