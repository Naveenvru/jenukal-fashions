import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import products from '../data/products';
import './SellItemPage.css';

const SellItemPage = () => {
    const { productId } = useParams();
    const history = useHistory();
    const { user, isAuthenticated, updateUserEarnings, addUserOrder } = useAuth();
    const [product, setProduct] = useState(null);
    const [sellPrice, setSellPrice] = useState('');
    const [customMargin, setCustomMargin] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [showShareModal, setShowShareModal] = useState(false);
    const [description, setDescription] = useState('');

    useEffect(() => {
        const foundProduct = products.find(p => p.id === parseInt(productId));
        if (foundProduct) {
            setProduct(foundProduct);
            setCustomMargin(foundProduct.sellMargin.toString());
            // Set suggested sell price (original price + margin)
            const suggestedPrice = (foundProduct.price * (1 + foundProduct.sellMargin / 100));
            setSellPrice(suggestedPrice.toFixed(2));
            setDescription(`High-quality ${foundProduct.name.toLowerCase()} in excellent condition. Perfect for ${foundProduct.category} enthusiasts!`);
        }
    }, [productId]);

    // Real-time profit calculation when margin changes
    useEffect(() => {
        if (product && customMargin !== '') {
            const margin = parseFloat(customMargin) || 0;
            const newPrice = (product.price * (1 + margin / 100));
            setSellPrice(newPrice.toFixed(2));
        }
    }, [customMargin, product]);

    const handleSellSubmit = (e) => {
        e.preventDefault();
        if (!isAuthenticated) {
            window.showToast('Please sign in to sell items', 'error');
            return;
        }

        // Calculate profit
        const profit = (parseFloat(sellPrice) - product.price) * quantity;
        const totalEarning = profit;
        
        // Create order object
        const order = {
            id: Date.now(),
            productId: product.id,
            productName: product.name,
            sellPrice: parseFloat(sellPrice),
            originalPrice: product.price,
            quantity: quantity,
            profit: profit,
            totalEarning: totalEarning,
            status: 'Listed',
            listedDate: new Date().toISOString(),
            description: description
        };

        // Update user earnings and add order
        updateUserEarnings(totalEarning);
        addUserOrder(order);
        
        // Simulate listing the item
        window.showToast(`Item listed successfully! Potential profit: ₹${profit.toFixed(2)}`, 'success');
        
        // In a real app, this would create a seller listing
        setTimeout(() => {
            history.push('/profile?tab=orders');
        }, 1500);
    };

    const handleShare = (platform) => {
        const shareText = `Check out this ${product.name} on Jenukal Fashions! Only ₹${sellPrice}`;
        const shareUrl = window.location.href;
        
        const shareUrls = {
            whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
            twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
        };

        if (shareUrls[platform]) {
            window.open(shareUrls[platform], '_blank');
        }
        setShowShareModal(false);
    };

    if (!product) {
        return <div>Product not found</div>;
    }

    const profit = (parseFloat(sellPrice || 0) - product.price) * quantity;
    const profitPercentage = ((parseFloat(sellPrice || 0) - product.price) / product.price * 100);

    return (
        <div className="sell-item-page">
            <div className="container">
                <button className="back-btn" onClick={() => history.goBack()}>
                    ← Back
                </button>

                <div className="sell-item-content">
                    <div className="product-preview">
                        <div className="product-image-section">
                            <img src={product.image} alt={product.name} />
                            <div className="product-badges">
                                {product.prime && <span className="badge prime">Prime</span>}
                                {product.discount > 0 && <span className="badge discount">-{product.discount}%</span>}
                            </div>
                        </div>
                        <div className="product-details">
                            <h2>{product.name}</h2>
                            <div className="product-info-grid">
                                <div className="info-item">
                                    <span className="label">Category:</span>
                                    <span className="value">{product.category}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Original Price:</span>
                                    <span className="value price">₹{product.price}</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Rating:</span>
                                    <span className="value">⭐ {product.rating} ({product.reviews} reviews)</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Suggested Margin:</span>
                                    <span className="value margin">{product.sellMargin}%</span>
                                </div>
                                <div className="info-item">
                                    <span className="label">Affiliate Commission:</span>
                                    <span className="value commission">{product.affiliateCommission}%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="sell-form-section">
                        <h3>💰 Sell on Jenukal</h3>
                        <form onSubmit={handleSellSubmit} className="sell-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Custom Margin (%)</label>
                                    <input
                                        type="number"
                                        value={customMargin}
                                        onChange={(e) => setCustomMargin(e.target.value)}
                                        min="0"
                                        max="200"
                                        step="0.1"
                                        placeholder="Enter margin percentage"
                                    />
                                    <small>Suggested: {product.sellMargin}% | Higher margin = More profit</small>
                                </div>

                                <div className="form-group">
                                    <label>Your Selling Price (₹)</label>
                                    <input
                                        type="number"
                                        value={sellPrice}
                                        onChange={(e) => setSellPrice(e.target.value)}
                                        min={product.price}
                                        step="0.01"
                                        required
                                        readOnly
                                    />
                                    <small>Auto-calculated based on margin</small>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Quantity</label>
                                    <input
                                        type="number"
                                        value={quantity}
                                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                                        min="1"
                                        max="100"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Product Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows="3"
                                    placeholder="Describe the product condition, features, etc."
                                />
                            </div>

                            <div className="profit-calculator">
                                <h4>Profit Calculator</h4>
                                <div className="calculation">
                                    <div className="calc-line">
                                        <span>Selling Price:</span>
                                        <span>₹{sellPrice || 0}</span>
                                    </div>
                                    <div className="calc-line">
                                        <span>Original Price:</span>
                                        <span>-₹{product.price}</span>
                                    </div>
                                    <div className="calc-line profit-line">
                                        <span>Profit per item:</span>
                                        <span className={profit > 0 ? 'positive' : 'negative'}>
                                            ₹{(parseFloat(sellPrice || 0) - product.price).toFixed(2)}
                                            {profit > 0 && ` (+${profitPercentage.toFixed(1)}%)`}
                                        </span>
                                    </div>
                                    <div className="calc-line total-line">
                                        <span>Total Profit ({quantity} items):</span>
                                        <span className={profit > 0 ? 'positive' : 'negative'}>
                                            ₹{profit.toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="action-buttons">
                                <button 
                                    type="submit" 
                                    className="list-item-btn"
                                    disabled={!isAuthenticated}
                                >
                                    {isAuthenticated ? 'List Item for Sale' : 'Sign In to Sell'}
                                </button>
                                
                                <button 
                                    type="button" 
                                    className="share-btn"
                                    onClick={() => setShowShareModal(true)}
                                >
                                    🔗 Share & Earn
                                </button>
                            </div>
                        </form>

                        {!isAuthenticated && (
                            <div className="auth-prompt">
                                <p>Sign in to start selling and earn money!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Share Modal */}
                {showShareModal && (
                    <div className="share-modal-overlay" onClick={() => setShowShareModal(false)}>
                        <div className="share-modal" onClick={(e) => e.stopPropagation()}>
                            <h3>Share & Earn Commission</h3>
                            <p>Share this product and earn ₹{(product.price * product.affiliateCommission / 100).toFixed(2)} for each sale!</p>
                            
                            <div className="share-buttons">
                                <button onClick={() => handleShare('whatsapp')} className="share-btn whatsapp">
                                    📱 WhatsApp
                                </button>
                                <button onClick={() => handleShare('facebook')} className="share-btn facebook">
                                    📘 Facebook
                                </button>
                                <button onClick={() => handleShare('twitter')} className="share-btn twitter">
                                    🐦 Twitter
                                </button>
                                <button onClick={() => handleShare('linkedin')} className="share-btn linkedin">
                                    💼 LinkedIn
                                </button>
                            </div>
                            
                            <button 
                                className="close-modal-btn"
                                onClick={() => setShowShareModal(false)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellItemPage;