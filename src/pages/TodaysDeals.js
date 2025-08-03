import React from 'react';
import './TodaysDeals.css';

const TodaysDeals = () => {
    return (
        <div className="deals-page">
            <div className="container">
                <h1>Today's Deals</h1>
                <div className="deals-banner">
                    <h2>Lightning Deals - Limited Time Offers</h2>
                    <p>Save up to 70% on selected items</p>
                </div>
                
                <div className="deals-categories">
                    <div className="deal-category">
                        <h3>Fashion Deals</h3>
                        <p>Up to 50% off on clothing</p>
                    </div>
                    <div className="deal-category">
                        <h3>Electronics</h3>
                        <p>Up to 40% off on gadgets</p>
                    </div>
                    <div className="deal-category">
                        <h3>Home & Garden</h3>
                        <p>Up to 60% off on home essentials</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodaysDeals;
