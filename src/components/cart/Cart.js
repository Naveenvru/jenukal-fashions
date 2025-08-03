import React, { useState } from 'react';
import './Cart.css';

const Cart = () => {
    // Sample cart items for demonstration
    const [cartItems, setCartItems] = useState([
        {
            id: 1,
            name: "Stylish Summer Dress - Women's Casual Floral Print Midi Dress",
            price: 49.99,
            originalPrice: 79.99,
            image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=100&h=100&fit=crop",
            quantity: 2,
            prime: true,
            inStock: true
        },
        {
            id: 2,
            name: "Premium Leather Handbag - Genuine Leather Shoulder Bag",
            price: 149.99,
            originalPrice: 220.00,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop",
            quantity: 1,
            prime: true,
            inStock: true
        }
    ]);

    const [selectedItems, setSelectedItems] = useState(new Set([1, 2]));
    const [saveForLater, setSaveForLater] = useState([]);

    const handleRemove = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
        setSelectedItems(prev => {
            const newSet = new Set(prev);
            newSet.delete(id);
            return newSet;
        });
    };

    const handleQuantityChange = (id, quantity) => {
        if (quantity < 1) return;
        setCartItems(cartItems.map(item => 
            item.id === id ? { ...item, quantity } : item
        ));
    };

    const handleSelectItem = (id) => {
        setSelectedItems(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const handleSaveForLater = (item) => {
        handleRemove(item.id);
        setSaveForLater([...saveForLater, item]);
    };

    const handleMoveToCart = (item) => {
        setSaveForLater(saveForLater.filter(saved => saved.id !== item.id));
        setCartItems([...cartItems, { ...item, quantity: 1 }]);
    };

    const selectedCartItems = cartItems.filter(item => selectedItems.has(item.id));
    const subtotal = selectedCartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const savings = selectedCartItems.reduce((total, item) => 
        total + ((item.originalPrice - item.price) * item.quantity), 0);
    const shipping = subtotal > 35 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    return (
        <div className="cart-container">
            <div className="cart-main">
                <div className="cart-header">
                    <h1>Shopping Cart</h1>
                    <button className="deselect-all">Deselect all items</button>
                    <span className="price-header">Price</span>
                </div>

                {cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <img src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200&h=200&fit=crop" alt="Empty cart" />
                        <h2>Your Amazon Cart is empty</h2>
                        <p>Shop today's deals</p>
                    </div>
                ) : (
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="item-checkbox">
                                    <input
                                        type="checkbox"
                                        checked={selectedItems.has(item.id)}
                                        onChange={() => handleSelectItem(item.id)}
                                    />
                                </div>

                                <div className="item-image">
                                    <img src={item.image} alt={item.name} />
                                </div>

                                <div className="item-details">
                                    <h3 className="item-name">{item.name}</h3>
                                    <div className="item-status">
                                        {item.inStock ? (
                                            <span className="in-stock">In Stock</span>
                                        ) : (
                                            <span className="out-of-stock">Currently unavailable</span>
                                        )}
                                    </div>
                                    {item.prime && (
                                        <div className="prime-delivery">
                                            <span className="prime-badge-small">Prime</span>
                                            <span>FREE delivery by Tomorrow</span>
                                        </div>
                                    )}

                                    <div className="item-actions">
                                        <div className="quantity-selector">
                                            <select 
                                                value={item.quantity} 
                                                onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                                            >
                                                {[...Array(10)].map((_, i) => (
                                                    <option key={i + 1} value={i + 1}>Qty: {i + 1}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <button 
                                            className="action-btn"
                                            onClick={() => handleRemove(item.id)}
                                        >
                                            Delete
                                        </button>
                                        <button 
                                            className="action-btn"
                                            onClick={() => handleSaveForLater(item)}
                                        >
                                            Save for later
                                        </button>
                                        <button className="action-btn">Compare with similar items</button>
                                        <button className="action-btn">Share</button>
                                    </div>
                                </div>

                                <div className="item-price">
                                    <div className="current-price">${item.price}</div>
                                    {item.originalPrice > item.price && (
                                        <div className="original-price">${item.originalPrice}</div>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Save for later section */}
                        {saveForLater.length > 0 && (
                            <div className="save-for-later">
                                <h2>Save for later ({saveForLater.length} items)</h2>
                                <div className="saved-items">
                                    {saveForLater.map(item => (
                                        <div key={item.id} className="saved-item">
                                            <img src={item.image} alt={item.name} />
                                            <div className="saved-item-details">
                                                <h4>{item.name}</h4>
                                                <div className="saved-item-price">${item.price}</div>
                                                <button onClick={() => handleMoveToCart(item)}>
                                                    Move to Cart
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Checkout sidebar */}
            <div className="cart-sidebar">
                <div className="subtotal-section">
                    <div className="subtotal-line">
                        <span>Subtotal ({selectedCartItems.length} items): </span>
                        <span className="subtotal-price">${subtotal.toFixed(2)}</span>
                    </div>
                    {savings > 0 && (
                        <div className="savings-line">
                            <span>Your Savings: </span>
                            <span className="savings-price">-${savings.toFixed(2)}</span>
                        </div>
                    )}
                    
                    <div className="gift-option">
                        <input type="checkbox" id="gift" />
                        <label htmlFor="gift">This order contains a gift</label>
                    </div>

                    <button className="proceed-checkout-btn">
                        Proceed to checkout
                    </button>

                    <div className="emi-option">
                        <span>EMI Available</span>
                    </div>
                </div>

                <div className="order-summary">
                    <h3>Order Summary</h3>
                    <div className="summary-line">
                        <span>Items ({selectedCartItems.length}):</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-line">
                        <span>Shipping & handling:</span>
                        <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="summary-line">
                        <span>Total before tax:</span>
                        <span>${(subtotal + shipping).toFixed(2)}</span>
                    </div>
                    <div className="summary-line">
                        <span>Estimated tax:</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="summary-line total-line">
                        <span>Order total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    {shipping === 0 && (
                        <div className="free-shipping-notice">
                            <span>✓ Your order qualifies for FREE Shipping</span>
                        </div>
                    )}
                </div>

                <div className="security-notice">
                    <span>🔒 Secure transaction</span>
                </div>
            </div>
        </div>
    );
};

export default Cart;