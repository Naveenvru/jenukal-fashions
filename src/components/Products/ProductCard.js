import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useCart } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { id, name, price, image, available, originalPrice, rating, reviews, prime, discount, sellMargin, affiliateCommission } = product;
    const [isWishlisted, setIsWishlisted] = useState(false);
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const history = useHistory();

    const handleAddToCart = () => {
        if (available) {
            addToCart(product);
            if (window.showToast) {
                window.showToast(`${name} added to cart!`, 'success');
            }
        }
    };

    const handleSellItem = () => {
        history.push(`/sell/${id}`);
    };

    const toggleWishlist = () => {
        setIsWishlisted(!isWishlisted);
    };

    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(<span key={i} className="star filled">★</span>);
            } else if (i === fullStars && hasHalfStar) {
                stars.push(<span key={i} className="star half">★</span>);
            } else {
                stars.push(<span key={i} className="star empty">☆</span>);
            }
        }
        return stars;
    };

    return (
        <div className="product-card amazon-style">
            <div className="product-image-container">
                <img src={image} alt={name} className="product-image" />
                {discount && <div className="discount-badge">-{discount}%</div>}
                {prime && <div className="prime-badge">Prime</div>}
                <button 
                    className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                    onClick={toggleWishlist}
                >
                    ♡
                </button>
            </div>
            
            <div className="product-info">
                <h3 className="product-name">{name}</h3>
                
                <div className="rating-section">
                    <div className="stars">
                        {renderStars(rating || 4.2)}
                    </div>
                    <span className="review-count">({reviews || 1247})</span>
                </div>

                <div className="price-section">
                    <span className="current-price">
                        <span className="currency">$</span>
                        <span className="price-main">{Math.floor(price)}</span>
                        <span className="price-decimal">{((price % 1) * 100).toFixed(0).padStart(2, '0')}</span>
                    </span>
                    {originalPrice && originalPrice > price && (
                        <span className="original-price">${originalPrice.toFixed(2)}</span>
                    )}
                </div>

                {prime && (
                    <div className="prime-delivery">
                        <span className="prime-text">FREE delivery</span>
                        <span className="delivery-date">Tomorrow, Aug 3</span>
                    </div>
                )}

                <div className="product-actions">
                    {available ? (
                        <>
                            <button className="add-to-cart-btn" onClick={handleAddToCart}>
                                Add to Cart
                            </button>
                            <button className="buy-now-btn">
                                Buy Now
                            </button>
                            <button className="sell-item-btn" onClick={handleSellItem}>
                                💰 Sell this item
                            </button>
                        </>
                    ) : (
                        <div className="out-of-stock">
                            <span>Currently unavailable</span>
                            <button className="notify-btn">Notify me</button>
                        </div>
                    )}
                    
                    {/* Affiliate Info */}
                    {isAuthenticated && (
                        <div className="affiliate-info">
                            <small>
                                🤝 Earn ₹{(price * affiliateCommission / 100).toFixed(2)} commission
                            </small>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;