import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { processPayment } from '../../services/paymentService';
import './Checkout.css';

const Checkout = ({ cartItems = [], totalAmount = 0 }) => {
    const [loading, setLoading] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const history = useHistory();

    // Form states
    const [shippingAddress, setShippingAddress] = useState({
        fullName: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States'
    });

    const [paymentInfo, setPaymentInfo] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        nameOnCard: '',
        billingAddress: 'same'
    });

    // Sample cart data for demo
    const demoCartItems = [
        {
            id: 1,
            name: "Stylish Summer Dress - Women's Casual Floral Print Midi Dress",
            price: 49.99,
            originalPrice: 79.99,
            image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=100&h=100&fit=crop",
            quantity: 2,
            prime: true
        },
        {
            id: 2,
            name: "Premium Leather Handbag - Genuine Leather Shoulder Bag",
            price: 149.99,
            originalPrice: 220.00,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop",
            quantity: 1,
            prime: true
        }
    ];

    const items = cartItems.length > 0 ? cartItems : demoCartItems;
    const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 35 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const handleShippingSubmit = (e) => {
        e.preventDefault();
        setCurrentStep(2);
    };

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await processPayment({
                items,
                shippingAddress,
                paymentInfo,
                totalAmount: total
            });
            
            if (response.success) {
                history.push('/confirmation');
            } else {
                alert('Payment failed. Please try again.');
            }
        } catch (error) {
            console.error('Payment error:', error);
            alert('An error occurred during payment. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const renderProgressBar = () => (
        <div className="checkout-progress">
            <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
                <span className="step-number">1</span>
                <span className="step-label">Shipping</span>
            </div>
            <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
                <span className="step-number">2</span>
                <span className="step-label">Payment</span>
            </div>
            <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
                <span className="step-number">3</span>
                <span className="step-label">Review</span>
            </div>
        </div>
    );

    const renderShippingForm = () => (
        <div className="checkout-section">
            <h2>Shipping Address</h2>
            <form onSubmit={handleShippingSubmit} className="shipping-form">
                <div className="form-group">
                    <label>Full Name *</label>
                    <input
                        type="text"
                        value={shippingAddress.fullName}
                        onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label>Address *</label>
                    <input
                        type="text"
                        value={shippingAddress.address}
                        onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                        required
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>City *</label>
                        <input
                            type="text"
                            value={shippingAddress.city}
                            onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>State *</label>
                        <select
                            value={shippingAddress.state}
                            onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})}
                            required
                        >
                            <option value="">Select State</option>
                            <option value="CA">California</option>
                            <option value="NY">New York</option>
                            <option value="TX">Texas</option>
                            <option value="FL">Florida</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>ZIP Code *</label>
                        <input
                            type="text"
                            value={shippingAddress.zipCode}
                            onChange={(e) => setShippingAddress({...shippingAddress, zipCode: e.target.value})}
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="continue-btn">
                    Continue to Payment
                </button>
            </form>
        </div>
    );

    const renderPaymentForm = () => (
        <div className="checkout-section">
            <h2>Payment Method</h2>
            
            <div className="payment-methods">
                <div className="payment-option">
                    <input
                        type="radio"
                        id="card"
                        name="payment"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label htmlFor="card">Credit or Debit Card</label>
                    <div className="card-icons">
                        <span>💳 Visa</span>
                        <span>💳 Mastercard</span>
                        <span>💳 Amex</span>
                    </div>
                </div>

                <div className="payment-option">
                    <input
                        type="radio"
                        id="paypal"
                        name="payment"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label htmlFor="paypal">PayPal</label>
                </div>

                <div className="payment-option">
                    <input
                        type="radio"
                        id="amazon-pay"
                        name="payment"
                        value="amazon-pay"
                        checked={paymentMethod === 'amazon-pay'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label htmlFor="amazon-pay">Amazon Pay</label>
                </div>

                <div className="payment-option">
                    <input
                        type="radio"
                        id="apple-pay"
                        name="payment"
                        value="apple-pay"
                        checked={paymentMethod === 'apple-pay'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <label htmlFor="apple-pay">Apple Pay</label>
                </div>
            </div>

            {paymentMethod === 'card' && (
                <form onSubmit={handlePaymentSubmit} className="payment-form">
                    <div className="form-group">
                        <label>Card Number *</label>
                        <input
                            type="text"
                            value={paymentInfo.cardNumber}
                            onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                            placeholder="1234 5678 9012 3456"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Expiry Date *</label>
                            <input
                                type="text"
                                value={paymentInfo.expiryDate}
                                onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
                                placeholder="MM/YY"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>CVV *</label>
                            <input
                                type="text"
                                value={paymentInfo.cvv}
                                onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                                placeholder="123"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Name on Card *</label>
                        <input
                            type="text"
                            value={paymentInfo.nameOnCard}
                            onChange={(e) => setPaymentInfo({...paymentInfo, nameOnCard: e.target.value})}
                            required
                        />
                    </div>

                    <button type="submit" className="place-order-btn" disabled={loading}>
                        {loading ? 'Processing...' : `Place Order - $${total.toFixed(2)}`}
                    </button>
                </form>
            )}

            {paymentMethod !== 'card' && (
                <button 
                    className="place-order-btn"
                    onClick={() => alert(`${paymentMethod} payment will be processed`)}
                >
                    Continue with {paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1)}
                </button>
            )}
        </div>
    );

    return (
        <div className="checkout-container">
            <div className="checkout-main">
                <div className="checkout-header">
                    <h1>Checkout</h1>
                    {renderProgressBar()}
                </div>

                {currentStep === 1 && renderShippingForm()}
                {currentStep === 2 && renderPaymentForm()}
            </div>

            <div className="checkout-sidebar">
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    
                    <div className="order-items">
                        {items.map(item => (
                            <div key={item.id} className="order-item">
                                <img src={item.image} alt={item.name} />
                                <div className="item-info">
                                    <h4>{item.name}</h4>
                                    <div className="item-qty">Qty: {item.quantity}</div>
                                    <div className="item-price">${item.price}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="order-totals">
                        <div className="total-line">
                            <span>Items ({items.length}):</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="total-line">
                            <span>Shipping & handling:</span>
                            <span>${shipping.toFixed(2)}</span>
                        </div>
                        <div className="total-line">
                            <span>Total before tax:</span>
                            <span>${(subtotal + shipping).toFixed(2)}</span>
                        </div>
                        <div className="total-line">
                            <span>Estimated tax:</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="total-line grand-total">
                            <span>Order total:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="security-badges">
                        <div className="security-badge">🔒 SSL Secured</div>
                        <div className="security-badge">✓ Money Back Guarantee</div>
                        <div className="security-badge">📞 24/7 Support</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;